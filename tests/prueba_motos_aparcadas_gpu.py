async def run(pg):
    result = await pg.evaluate("""() => {
      const d = __dbg;
      const slots = d.PARKED.slots.filter(s => s.alive);
      const bikes = slots.filter(s => d.VMODELS[s.type]?.moto);
      const models = new Set(bikes.map(s => s.type));
      const samples = [bikes.find(s => s.floor === undefined), bikes.find(s => s.floor !== undefined)];
      const activated = samples.map(slot => {
        if (!slot || !(slot.bm || slot.inst)) return false;
        const bike = d.activateParked(slot);
        const ok = !slot.alive && bike.model.id === slot.type && bike.color === slot.color &&
          bike.driver === null && bike.wheels.length === 2 && (!slot.bm || !slot.bm.getVisibleAt(slot.bid));
        bike.remove();
        return ok;
      });
      return {total: slots.length, motorcycles: bikes.length, models: models.size, activated};
    }""")
    print("Motos aparcadas:", result)
    assert result["motorcycles"] == int(result["total"] * 0.15 + 0.5), result
    assert result["models"] == 9 and all(result["activated"]), result
