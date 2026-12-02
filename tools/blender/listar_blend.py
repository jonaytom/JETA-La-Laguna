"""Lista lo que hay en un .blend (objetos de malla, su colección, propiedades propias, vértices, grupos de huesos y materiales)
para preparar su exportación. Uso: blender -b archivo.blend --python tools/blender/listar_blend.py"""
import bpy

for ob in bpy.data.objects:
    cols = ','.join(c.name for c in ob.users_collection)
    props = {k: ob[k] for k in ob.keys() if not k.startswith('_')}
    if ob.type == 'MESH':
        me = ob.data
        vg = [g.name for g in ob.vertex_groups][:6]
        mats = [m.name if m else None for m in me.materials]
        par = ob.parent.name if ob.parent else ''
        print(f'MESH {ob.name!r} col={cols!r} props={props} v={len(me.vertices)} f={len(me.polygons)} '
              f'grupos={len(ob.vertex_groups)}{vg} mats={mats} padre={par!r} hide={ob.hide_render}')
    elif ob.type == 'ARMATURE':
        print(f'ARMATURE {ob.name!r} col={cols!r} huesos={len(ob.data.bones)}')
