"""v1.4.88: exporta la gorra de Codex (Gorra de Boca Papa y Canarion.blend: frontal, de lado y del revés) como accesorio
rígido de la cabeza, en el espacio del hueso Head del juego: relativa a la cabeza de su esqueleto y con los ejes del juego
(x, z, −y), como el pelo. Tres materiales: tela, costura y líneas. Uso: blender -b archivo.blend --python
tools/blender/exportar_gorra_codex.py -- salida.json"""
import base64
import json
import sys
from array import array
from pathlib import Path

import bpy

out = Path(sys.argv[sys.argv.index('--') + 1])
res = {}
for ob in bpy.data.objects:
    if ob.type != 'MESH' or 'orientacion' not in ob.keys():
        continue
    rig = ob.parent
    hb = rig.data.bones['Head']
    head = rig.matrix_world @ hb.head_local  # the head bone's root, in the world
    pts = []
    for v in ob.data.vertices:
        w = ob.matrix_world @ v.co - head
        pts.append((w.x, w.z, -w.y))
    tris_by = {}
    for poly in ob.data.polygons:
        vs = list(poly.vertices)
        for i in range(1, len(vs) - 1):
            tris_by.setdefault(poly.material_index, []).extend((vs[0], vs[i], vs[i + 1]))
    groups, idx = [], []
    for m, ix in sorted(tris_by.items()):
        groups.append([len(idx), len(ix), m])
        idx.extend(ix)
    key = {'Frontal': 'frontal', 'De lado': 'lado', 'Del revés': 'reves'}[ob['orientacion']]
    ys = [p[1] for p in pts]
    zs = [p[2] for p in pts]
    res[key] = {
        'p': base64.b64encode(array('h', (round(c * 4000) for p in pts for c in p)).tobytes()).decode('ascii'),
        'i': base64.b64encode(array('H', idx).tobytes()).decode('ascii'),
        'g': groups,
        'caja': [round(min(ys), 3), round(max(ys), 3), round(min(zs), 3), round(max(zs), 3)],
    }
out.write_text(json.dumps(res, separators=(',', ':')), encoding='utf-8')
print('GORRA', {k: v['caja'] for k, v in res.items()})
