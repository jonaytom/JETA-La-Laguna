"""v1.4.88: exporta las prendas nuevas de Codex (bikini, leggings, kilt, cadenas de oro) al formato del vestuario del juego
(las partes de data/vestuario.json: p int16 a 1/4000 m, c colores, i índices, g grupos por material, j huesos y w pesos).
Cada prenda está por talla sobre su esqueleto, separado del resto en el archivo: se toma relativa a su esqueleto y se pasa
a coordenadas del juego (x, z, −y). Comprueba el encaje con el maniquí de la misma talla.
Uso: blender -b archivo.blend --python tools/blender/exportar_prendas_codex.py -- salida.json data/chars.json sexo"""
import base64
import json
import sys
from array import array
from pathlib import Path

import bpy

args = sys.argv[sys.argv.index('--') + 1:]
out_path, chars_path, sex = Path(args[0]), Path(args[1]), args[2]
skel = [b['n'] for b in json.loads(chars_path.read_text(encoding='utf-8'))['skel']]
BONE = {n: i for i, n in enumerate(skel)}
# the game's garment name for each of Codex's categories
NAMES = {'bikini_top': 'Bikini', 'leggings': 'Leggings', 'kilt': 'Kilt', 'collar': 'Cadenas'}


def enc(kind: str, values) -> str:
    return base64.b64encode(array(kind, values).tobytes()).decode('ascii')


def game(v):
    return (v.x, v.z, -v.y)


def local_points(ob):
    rig = ob.parent
    inv = rig.matrix_world.inverted() if rig else None
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = ev.to_mesh()
    mw = ob.matrix_world
    pts = [game(inv @ (mw @ v.co)) if inv else game(mw @ v.co) for v in me.vertices]
    return pts, me, ev


# v1.4.89 (Codex, 3-dic: «el exportador leyó el modificador de esqueleto ya evaluado… el juego aplica sus animaciones una
# segunda vez»): the rigs to their rest pose before reading, so the garments come out in the bind pose
for rig in bpy.data.objects:
    if rig.type == 'ARMATURE':
        rig.data.pose_position = 'REST'
bpy.context.view_layer.update()

result = {'sex': sex, 'parts': {}, 'clothes': {}, 'check': {}}
for ob in bpy.data.objects:
    if ob.type != 'MESH' or 'categoria' not in ob.keys() or ob['categoria'] not in NAMES:
        continue
    name, size = NAMES[ob['categoria']], ob['talla']
    pts, me, ev = local_points(ob)
    # triangles by material
    by_mat = {}
    for poly in me.polygons:
        vs = list(poly.vertices)
        dst = by_mat.setdefault(poly.material_index, [])
        for i in range(1, len(vs) - 1):
            dst.extend((vs[0], vs[i], vs[i + 1]))
    groups, idx = [], []
    for m, ix in sorted(by_mat.items()):
        groups.append([len(idx), len(ix), m])
        idx.extend(ix)
    # bones: the four strongest of each vertex, by the game's skeleton order
    gname = {g.index: g.name for g in ob.vertex_groups}
    bj, bw, missing = [], [], set()
    for v in ob.data.vertices:
        e = [(BONE.get(gname[g.group]), g.weight) for g in v.groups if g.weight > 0]
        for g in v.groups:
            if gname[g.group] not in BONE:
                missing.add(gname[g.group])
        e = sorted([x for x in e if x[0] is not None], key=lambda t: -t[1])[:4] or [(BONE['spine_01'], 1.0)]
        tot = sum(w for _, w in e)
        q = [round(255 * w / tot) for _, w in e]
        q[0] += 255 - sum(q)
        bj.extend([j for j, _ in e] + [0] * (4 - len(e)))
        bw.extend(q + [0] * (4 - len(e)))
    cols = []
    for m in ob.data.materials:
        c = m.diffuse_color[:3] if m else (0.8, 0.8, 0.8)
        if m and m.use_nodes:
            b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
            if b:
                c = b.inputs['Base Color'].default_value[:3]
        cols.append([round(x, 5) for x in c])
    key = f'{sex}/{size}/{name}'
    result['parts'][key] = {
        'p': enc('h', (max(-32767, min(32767, round(v * 4000))) for p in pts for v in p)),
        'c': cols,
        'i': enc('H', idx),
        'g': groups,
        'j': enc('B', bj),
        'w': enc('B', bw),
    }
    result['clothes'].setdefault(size, {})[name] = key
    # the check: the mannequin of the same rig, in the same frame (its lowest point, its height)
    man = next((o for o in ob.parent.children if o.type == 'MESH' and o.name.startswith('Maniquí')), None) if ob.parent else None
    chk = {'v': len(pts), 'sin_hueso': sorted(missing)}
    if man:
        mp, _, mev = local_points(man)
        ys = [p[1] for p in mp]
        chk['maniqui'] = [round(min(ys), 3), round(max(ys), 3), round(sum(p[0] for p in mp) / len(mp), 3), round(sum(p[2] for p in mp) / len(mp), 3)]
        mev.to_mesh_clear()
    ys = [p[1] for p in pts]
    chk['prenda_y'] = [round(min(ys), 3), round(max(ys), 3)]
    result['check'][key] = chk
    ev.to_mesh_clear()

out_path.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('PRENDAS', len(result['parts']), json.dumps(result['check'], ensure_ascii=False)[:2500])
