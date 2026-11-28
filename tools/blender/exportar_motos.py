"""Export the approved Blender bikes and helmets into data/motos.json."""
import base64
import json
import struct
import sys
import zlib
from collections import defaultdict
from pathlib import Path

import bpy
from mathutils import Vector

BIKES = {
    'pci125': 'Ronda PCI125', 'hplus125': 'Yohama Hplus 125',
    'fredom50': 'Piggioto Fredom 50', 'np750z': 'Ronda NP750Z',
    'cbd1000': 'Ronda CBD 1000', 'notenes700': 'Yohama Notenes 700',
    'jtmP1200': 'JTM P 1200', 'asiaBro': 'Ronda Asia Bro',
    'zyp750': 'Wasakaka ZYP 750',
}
HELMETS = {'jet': 'Jet urbano', 'integral': 'Integral', 'modular': 'Modular', 'trail': 'Trail'}
GROUPS = ('01 Carroceria', '02 Direccion', '03 Rueda delantera', '04 Rueda trasera', '05 Motor y suspension')
ANCHORS = ('PIVOTE_DIRECCION', 'EJE_DELANTERO', 'EJE_TRASERO', 'ASIENTO_PILOTO',
           'ASIENTO_PASAJERO', 'MANO_D', 'MANO_I', 'PIE_D', 'PIE_I', 'PIE_PASAJERO_D', 'PIE_PASAJERO_I')


def axis(v):
    return (v.x, v.z, -v.y)


def coordinates(v):
    return [round(n, 5) for n in axis(v)]


def material_key(mat):
    if mat is None:
        raise ValueError('Falta un material')
    shader = next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    value = lambda name: shader.inputs[name].default_value
    name = mat.name.lower()
    glass = any(n.type == 'BSDF_TRANSPARENT' for n in mat.node_tree.nodes)
    solar = 'solar' in name
    visor = glass and name.startswith('visera ')
    if visor:
        dark = name.startswith(('visera integral', 'visera modular'))
        color = (0.006, 0.010, 0.017) if dark else (0.019, 0.027, 0.036)
        opacity = 0.90 if dark else 0.49
    else:
        color = value('Base Color')[:3]
        opacity = 0.53 if solar else 0.25
    light = 2 if name.startswith(('freno', 'piloto rojo')) else 1 if value('Emission Strength') > 0.6 else 0
    return (
        int(bool(mat.get('color_dinamico'))), *(round(n, 4) for n in color),
        round(value('Roughness'), 2), round(value('Metallic'), 2),
        opacity if glass else 1,
        light,
    )


def collect(collections, parked=False):
    batches = defaultdict(list)
    depsgraph = bpy.context.evaluated_depsgraph_get()
    limits = [Vector((float('inf'),)*3), Vector((-float('inf'),)*3)]
    for group, objects, origin in collections:
        for source in objects:
            if source.type not in {'MESH', 'CURVE', 'FONT'}:
                continue
            obj = source.evaluated_get(depsgraph)
            mesh = obj.to_mesh()
            proxy = None
            if parked and len(mesh.polygons) >= 24:
                # Simplify evaluated geometry, including bevelled curves and modifier-generated faces.
                simplified = bpy.data.meshes.new_from_object(obj)
                obj.to_mesh_clear()
                proxy = bpy.data.objects.new('Parked', simplified)
                bpy.context.scene.collection.objects.link(proxy)
                modifier = proxy.modifiers.new(name='Parked', type='DECIMATE')
                modifier.ratio = 0.10
                depsgraph.update()
                obj = proxy.evaluated_get(depsgraph)
                mesh = obj.to_mesh()
            try:
                mesh.calc_loop_triangles()
                transform = source.matrix_world
                normal = transform.to_3x3().inverted_safe().transposed()
                points = [transform @ v.co for v in mesh.vertices]
                for point in points:
                    for i, coordinate in enumerate(axis(point)):
                        limits[0][i] = min(limits[0][i], coordinate)
                        limits[1][i] = max(limits[1][i], coordinate)
                normals = mesh.corner_normals
                keys = [material_key(m) for m in mesh.materials]
                for tri in mesh.loop_triangles:
                    key = (group, keys[tri.material_index])
                    for index, loop in zip(tri.vertices, tri.loops):
                        pos = axis(points[index] - origin)
                        direction = axis((normal @ normals[loop].vector).normalized())
                        batches[key].append(tuple(round(n*4000) for n in pos) +
                                            tuple(round(n*127) for n in direction))
            finally:
                obj.to_mesh_clear()
                if proxy is not None:
                    bpy.data.objects.remove(proxy, do_unlink=True)
                    bpy.data.meshes.remove(simplified)

    data = bytearray()
    parts = []
    for (group, material), corners in batches.items():
        lookup = {}
        indices = []
        for corner in corners:
            indices.append(lookup.setdefault(corner, len(lookup)))
        width = 'H' if len(lookup) <= 65536 else 'I'
        parts.append([group, material, len(lookup), len(indices), width == 'I'])
        for vertex in lookup:
            data.extend(struct.pack('<3h3b', *vertex))
        data.extend(struct.pack(f'<{len(indices)}{width}', *indices))
    return {
        'parts': parts, 'n': len(data),
        'z': base64.b64encode(zlib.compress(data, 9, wbits=-15)).decode(),
        'size': [round(hi-lo, 4) for lo, hi in zip(*limits)],
    }


def bike(path):
    bpy.ops.wm.open_mainfile(filepath=str(path))
    anchors = {name: bpy.data.objects[name].matrix_world.translation for name in ANCHORS}
    groups = {1: anchors['PIVOTE_DIRECCION'], 2: anchors['EJE_DELANTERO'], 3: anchors['EJE_TRASERO']}
    result = collect((i if i < 4 else 0, bpy.data.collections[name].objects, groups.get(i, Vector()))
                     for i, name in enumerate(GROUPS))
    result['parked'] = collect(
        ((0, bpy.data.collections[name].objects, Vector()) for name in GROUPS), parked=True
    )
    result['anchors'] = {key: coordinates(value) for key, value in anchors.items()}
    axis_local = bpy.data.objects['PIVOTE_DIRECCION'].matrix_world.to_quaternion() @ Vector((0, 0, 1))
    result['steerAxis'] = coordinates(axis_local)
    return result


def helmets(path):
    bpy.ops.wm.open_mainfile(filepath=str(path))
    return {key: collect([(0, bpy.data.collections[name].objects, bpy.data.objects[name].matrix_world.translation)])
            for key, name in HELMETS.items()}


def main():
    root, output = map(Path, sys.argv[sys.argv.index('--')+1:])
    bikes = {key: bike(root / name / f'{name}.blend') for key, name in BIKES.items()}
    gear = helmets(root / 'Cascos moto' / 'Cascos moto.blend')
    output.write_text(json.dumps({'bikes': bikes, 'helmets': gear}, separators=(',', ':')), encoding='utf-8')
    for key, item in (bikes | gear).items():
        print(key, item['size'], sum(p[3] for p in item['parts'])//3, len(item['z']), flush=True)


if __name__ == '__main__':
    main()
