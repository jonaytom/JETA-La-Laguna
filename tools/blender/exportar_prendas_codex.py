"""v1.4.88: exporta las prendas nuevas de Codex (bikini, leggings, kilt, cadenas de oro) al formato del vestuario del juego
(las partes de data/vestuario.json: p int16 a 1/4000 m, c colores, i índices, g grupos por material, j huesos y w pesos).
Cada prenda está por talla sobre su esqueleto, separado del resto en el archivo: se toma relativa a su esqueleto y se pasa
a coordenadas del juego (x, z, −y). Comprueba el encaje con el maniquí de la misma talla.
Uso: blender -b archivo.blend --python tools/blender/exportar_prendas_codex.py -- salida.json data/chars.json sexo"""
import base64
import json
import sys
import zlib
from array import array
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

args = sys.argv[sys.argv.index('--') + 1:]
out_path, chars_path, sex = Path(args[0]), Path(args[1]), args[2]
chars = json.loads(chars_path.read_text(encoding='utf-8'))
skel = [b['n'] for b in chars['skel']]
selection = dict(zip(('name', 'prefix', 'wardrobe'), args[3:]))
if selection and len(args) != 6:
    raise ValueError('Indica nombre de prenda, prefijo del objeto y vestuario base')
if selection:
    encoded = json.loads(Path(selection['wardrobe']).read_bytes())
    body_by_size = json.loads(zlib.decompress(base64.b64decode(encoded['z']), -15))['bodies'][sex]
    body_part = next(p for p in chars['bodies'][sex]['parts'] if p['k'] == 'body')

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


def coverage_mask(size, points, indices):
    # Hide a face only when its whole surface points out to the fitted garment.
    def unpack(kind, value):
        out = array(kind)
        out.frombytes(base64.b64decode(value))
        return out

    raw = unpack('h', body_part['p'])
    delta = unpack('h', body_by_size[size]['body'])
    body = [Vector(tuple((raw[k] + delta[k]) / 4000 for k in range(i, i + 3))) for i in range(0, len(raw), 3)]
    faces = list(zip(*[iter(unpack('H', body_part['i']))] * 3))
    garment = BVHTree.FromPolygons(points, list(zip(*[iter(indices)] * 3)), all_triangles=True)
    covered = []
    min_y = min(v[1] for v in points) + 0.003
    max_y = max(v[1] for v in points) - 0.003
    for i, face in enumerate(faces):
        a, b, c = (body[v] for v in face)
        if any(v.y < min_y or v.y > max_y for v in (a, b, c)):
            continue
        normal = (b-a).cross(c-a).normalized()
        center = (a+b+c) / 3
        samples = (center, *(v.lerp(center, 0.09) for v in (a, b, c)))
        if all(garment.ray_cast(v - normal * 0.003, normal, 0.040)[0] is not None for v in samples):
            covered.append(i)
    return enc('H', covered)


# v1.4.89 (Codex, 3-dic: «el exportador leyó el modificador de esqueleto ya evaluado… el juego aplica sus animaciones una
# segunda vez»): the rigs to their rest pose before reading, so the garments come out in the bind pose
for rig in bpy.data.objects:
    if rig.type == 'ARMATURE':
        rig.data.pose_position = 'REST'
bpy.context.view_layer.update()

result = {'sex': sex, 'parts': {}, 'clothes': {}, 'check': {}}
for ob in bpy.data.objects:
    if ob.type != 'MESH':
        continue
    if selection:
        if not (ob.asset_data and ob.parent and ob.name.startswith(selection['prefix']) and ob.get('talla') in body_by_size):
            continue
        name = selection['name']
    else:
        if ob.get('categoria') not in NAMES:
            continue
        name = NAMES[ob['categoria']]
    size = ob['talla']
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
    if name in result['clothes'].setdefault(size, {}):
        raise ValueError(f'Prenda duplicada: {key}')
    result['clothes'][size][name] = key
    if selection:
        result.setdefault('masks', {}).setdefault(size, {})[name] = coverage_mask(size, pts, idx)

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
