"""v1.4.89: exporta la vegetación de Codex (Vegetacion - niveles de distancia.blend: 12 especies en tres niveles, cerca
«propuesta», «media» y «lejana») al formato del juego, data/vegetacion.json, y le añade el árbol de calle de su entrega
propia (Arbol de calle - niveles de detalle.json). Por especie y nivel, una pieza por material:
  vc  color por vértice (troncos, ramas, rosetas…), opaco
  leaf hojas del atlas «Follaje de calle» (UV, recorte alfa, doble cara)
  far  los tres planos cruzados del atlas lejano (UV, recorte alfa, doble cara)
Cada pieza: p int16 en milímetros (x, y arriba, z: los ejes del juego, x, z, −y de Blender), i índices (uint32), c colores
sRGB uint8 (solo vc), uv uint16 /65535 (leaf y far). Los vértices iguales (posición, color y UV) se juntan.
Los atlas van en PNG en base64 (el lejano reducido a 1024 px).
Uso: blender -b "Vegetacion - niveles de distancia.blend" --python tools/blender/exportar_vegetacion_codex.py --
     arbol_de_calle.json atlas_hojas.png salida.json"""
import base64
import json
import sys
import tempfile
from array import array
from pathlib import Path

import bpy

args = sys.argv[sys.argv.index('--') + 1:]
gen_path, leaf_png, out_path = Path(args[0]), Path(args[1]), Path(args[2])
KEYS = {
    'Laurel de Indias': 'laurel', 'Palmera canaria': 'palm', 'Pino canario': 'pine', 'Drago pequeño': 'drago',
    'Drago mediano': 'dragom', 'Drago grande': 'dragol', 'Boj': 'seto_boj', 'Buganvilla': 'seto_bug',
    'Flor amarilla': 'seto_flor', 'Hierba verde': 'hierba_verde', 'Hierba seca': 'hierba_seca', 'Matojo': 'matojo',
}
# (v1.4.90, Jonay: the near level is not used: the middle one from the foot of the tree)
LEVELS = {'media': 'mid', 'lejana': 'far'}
MATS = {'Vegetación por color de vértice': 'vc', 'Hojas | atlas con transparencia': 'leaf', 'Vegetación lejana | atlas RGBA': 'far'}


def b64(kind: str, values) -> str:
    return base64.b64encode(array(kind, values).tobytes()).decode('ascii')


class Part:
    """the vertices and triangles of one material of one level, joined as they come"""

    def __init__(self) -> None:
        self.key: dict[tuple, int] = {}
        self.p: list[int] = []
        self.c: list[int] = []
        self.uv: list[int] = []
        self.i: list[int] = []

    def vert(self, pos, col, uv) -> int:
        k = (pos, col, uv)
        n = self.key.get(k)
        if n is None:
            n = self.key[k] = len(self.p) // 3
            self.p.extend(pos)
            if col is not None:
                self.c.extend(col)
            if uv is not None:
                self.uv.extend(uv)
        return n

    def out(self) -> dict:
        d = {'p': b64('h', self.p), 'i': b64('I', self.i), 'tris': len(self.i) // 3}
        if self.c:
            d['c'] = b64('B', self.c)
        if self.uv:
            d['uv'] = b64('H', self.uv)
        return d


def q_pos(x: float, y: float, z: float) -> tuple:
    # Blender (x, y, z up) → game (x, y up, z = −y), in millimetres
    return (round(x * 1000), round(z * 1000), round(-y * 1000))


def mesh_into(ob, parts: dict) -> None:
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = ev.to_mesh()
    me.calc_loop_triangles()
    mat = MATS.get(ob.data.materials[0].name if ob.data.materials and ob.data.materials[0] else '', 'vc')
    part = parts.setdefault(mat, Part())
    ca = me.color_attributes.active_color if me.color_attributes else None
    uvl = me.uv_layers.active.data if me.uv_layers else None
    for tri in me.loop_triangles:
        ids = []
        for li, vi in zip(tri.loops, tri.vertices):
            v = me.vertices[vi].co
            col = None
            if mat == 'vc' and ca is not None:
                cc = ca.data[li if ca.domain == 'CORNER' else vi].color_srgb
                col = (round(cc[0] * 255), round(cc[1] * 255), round(cc[2] * 255))
            uv = None
            if mat != 'vc' and uvl is not None:
                u = uvl[li].uv
                uv = (max(0, min(65535, round(u[0] * 65535))), max(0, min(65535, round(u[1] * 65535))))
            ids.append(part.vert(q_pos(v.x, v.y, v.z), col, uv))
        part.i.extend(ids)
    ev.to_mesh_clear()


res: dict = {'kinds': {}, 'atlas': {}}
for col in bpy.data.collections:
    if ' | ' not in col.name:
        continue
    name, lvl = col.name.split(' | ', 1)
    if name not in KEYS or lvl not in LEVELS:
        continue
    parts: dict = {}
    for ob in col.objects:
        if ob.type == 'MESH':
            mesh_into(ob, parts)
    res['kinds'].setdefault(KEYS[name], {})[LEVELS[lvl]] = {m: p.out() for m, p in parts.items()}

# the street tree: its own delivery (cm, loose triangles; the crown with UV on the leaf atlas)
G = json.loads(gen_path.read_text(encoding='utf-8'))
sc = G.get('escala_posicion', 100)
gen = {}
for lvl, key in (('medio', 'mid'), ('lejos', 'far')):
    parts = {}
    for piece, mat in (('trunk', 'vc'), ('crown', 'leaf')):
        d = G['niveles'][lvl][piece]
        part = parts.setdefault(mat, Part())
        P, C, UV = d['p'], d.get('c'), d.get('uv')
        for k in range(len(P) // 3):
            # (already the game's axes: x, y up, z)
            pos = (round(P[3 * k] / sc * 1000), round(P[3 * k + 1] / sc * 1000), round(P[3 * k + 2] / sc * 1000))
            col = tuple(C[3 * k:3 * k + 3]) if (mat == 'vc' and C) else None
            uv = (round(UV[2 * k] * 65535), round(UV[2 * k + 1] * 65535)) if (mat == 'leaf' and UV) else None
            part.i.append(part.vert(pos, col, uv))
    gen[key] = {m: p.out() for m, p in parts.items()}
res['kinds']['gen'] = gen

# the atlases
res['atlas']['leaf'] = base64.b64encode(leaf_png.read_bytes()).decode('ascii')
far = next(im for im in bpy.data.images if im.name.startswith('Vegetacion lejana'))
far.scale(1024, 1024)
tmp = Path(tempfile.gettempdir()) / 'vegetacion_lejana_1024.png'
far.filepath_raw = str(tmp)
far.file_format = 'PNG'
far.save()
res['atlas']['far'] = base64.b64encode(tmp.read_bytes()).decode('ascii')

out_path.write_text(json.dumps(res, separators=(',', ':')), encoding='utf-8')
print('VEGETACION', {k: {l: {m: p['tris'] for m, p in v.items()} for l, v in lv.items()} for k, lv in res['kinds'].items()})
