async def run(pg):
    result = await pg.evaluate(r"""() => {
      const d = window.__dbg;
      const sizes = ['superSlim', 'extraSlim', 'normal', 'athletic', 'fat', 'extraFat', 'superFat'];
      const valid = [];
      for (const female of [false, true]) for (const size of sizes) {
        const h = d.makeHuman({ female, build: { size }, height: 1.75, sleeve: false, longPants: false, shoeStyle: female ? 'Tacón' : 'Diario' });
        for (const [speed, state] of [[1.2, 'ground'], [7, 'ground'], [2, 'air']]) d.animHuman(h, 0.13, speed, state);
        const names = h.fit.names;
        valid.push(h.look.build.size === size && Math.abs(h.body.scale.x * h.fit.height - 1.75) < 1e-6 &&
          h.body.scale.x === h.body.scale.y && h.body.scale.y === h.body.scale.z &&
          h.skeleton.bones.every(b => b.scale.x === 1 && b.scale.y === 1 && b.scale.z === 1) &&
          !h.bodyMesh.morphTargetInfluences && !h.body.children.some(m => m.userData.garment) &&
          h.bodyMesh.geometry.attributes.aGar && h.bodyMesh.material.userData.gar &&
          names[0] === (female ? 'Tirantes' : 'Baloncesto') && names[1] === (female ? 'Falda' : 'Corto') &&
          names[2] === (female ? 'Tacón' : 'Diario'));
      }

      const crowd = {};
      const riderCrowd = {};
      for (let i = 0; i < 10000; i++) {
        const size = d.humanBuild({ random: true }).size;
        const riderSize = d.humanBuild({ random: true, excludeXXL: true }).size;
        crowd[size] = (crowd[size] || 0) + 1;
        riderCrowd[riderSize] = (riderCrowd[riderSize] || 0) + 1;
      }
      const bikes = [];
      for (const model of Object.values(d.VMODELS).filter(m => m.moto && !m.gold)) {
        const h = d.makeHuman({ female: true, build: { size: 'normal' }, height: 1.65, sleeve: true, longPants: false, shoeStyle: 'Tac\u00f3n' });
        const car = new d.Car(model.phys, 0x663399, d.PLAYER.x + 35, d.PLAYER.z, 0, model);
        car.mesh.add(h.root);
        const before = h.bodyMesh.geometry;
        d.seatHuman(h, model, car._m.steering);
        const skirt = h.fit.skirt;
        const original = skirt.userData.garment;
        d.camera.position.set(car.x + 4, car.y + 2, car.z + 4); // (v1.4.57: riders refit their pose only near the camera)
        const hands = [];
        h.bodyMesh.geometry = d.humanLoGeo(h.bodyMesh.geometry, true);
        const feet = [];
        for (const [speed, angle] of [[0, 0], [Math.min(model.moto.top || 180, 180) / 3.6, 0.065]]) {
          car._m.steering.quaternion.setFromAxisAngle(car._m.steering.userData.axis, angle);
          for (let i = 0; i < 8; i++) d.animateMotoRider(h, speed, 1 / 30);
          const palm = h.rb.grips.map((grip, i) => {
            const wrist = grip.arm[2];
            const target = wrist.position.clone().fromArray(model.moto.anchors[i ? 'MANO_I' : 'MANO_D']);
            const pivot = target.clone().fromArray(model.moto.anchors.PIVOTE_DIRECCION);
            target.sub(pivot).applyQuaternion(car._m.steering.quaternion).add(pivot);
            const tip = h.skeleton.bones.find(b => b.name === 'middle_01_' + (i ? 'r' : 'l'));
            return car.mesh.worldToLocal(tip.getWorldPosition(target.clone())).distanceTo(target);
          });
          hands.push(palm.map(x => Math.round(x * 1000)));
          feet.push(h.rb.legs.map((leg, i) => {
            const anchor = leg[2].position.clone().fromArray(model.moto.anchors[i ? 'PIE_I' : 'PIE_D']);
            const toe = h.skeleton.bones.find(b => b.name === 'ball_' + (i ? 'r' : 'l'));
            const gap = car.mesh.worldToLocal(toe.getWorldPosition(anchor.clone())).sub(anchor);
            return Math.round(gap.length() * 1000);
          }));
        }
        const deformed = skirt.geometry !== original && skirt.geometry.attributes.position.array.every(Number.isFinite);
        const shoe = h.bodyMesh.material.userData.gar[12].getHex();
        const running = skirt.visible && h.bodyMesh.geometry !== before && h.fit.paint && shoe !== 0xffffff;
        const seatStable = h.skeleton.bones.every((b, i) => b.position.equals(h.moto.basePose[i][1]));
        d.unseatHuman(h);
        const restored = skirt.geometry === original && !skirt.visible && h.bodyMesh.geometry === before;
        h.root.removeFromParent();
        car.remove();
        bikes.push({ model: model.id, deformed, running, restored, seatStable, hands, feet });
      }
      const player = d.playerHuman;
      return { valid, bikes, crowd, riderCrowd, player: {
        height: player.body.scale.y * player.fit.height, jacket: player.look.jacket ?? null, top: player.fit.names[0], shirt: player.look.shirt, sole: player.bodyMesh.material.userData.gar[15].getHex(),
        shoes: player.fit.names[2], jeans: player.fit.names[1]
      }};
    }""")
    print(result)
    assert len(result["valid"]) == 14 and all(result["valid"]), result
    assert abs(result["player"]["height"] - 1.83) < 1e-6, result
    assert result["player"]["jacket"] is None and result["player"]["top"] == "Camisa" and result["player"]["shirt"] == 0x1F4D2B and result["player"]["sole"] != 0xD62828, result  # (v1.4.59: camiseta verde, sin chaqueta; v1.4.89: la suela negra de Codex, ya no roja)
    assert result["player"]["shoes"] == "Running" and result["player"]["jeans"] == "Vaqueros", result

    assert len(result["bikes"]) == 9, result
    assert all(all(bike[k] for k in ("deformed", "running", "restored", "seatStable")) for bike in result["bikes"]), result
    crowd = result["crowd"]
    assert crowd["normal"] > 6000 and all(120 < crowd[size] < 275 for size in ("superSlim", "superFat")), crowd
    assert "superFat" not in result["riderCrowd"], result["riderCrowd"]
    assert max(gap for bike in result["bikes"] for pose in bike["hands"] for gap in pose) <= 55, result
    assert max(gap for bike in result["bikes"] for pose in bike["feet"] for gap in pose) <= 80, result
