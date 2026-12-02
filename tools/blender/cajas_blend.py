"""Las cajas (mínimo y máximo por eje) de los vértices de cada malla de un .blend, en sus coordenadas propias (las de la
malla, sin la transformación del objeto), con su padre y hueso padre. Para calibrar ejes al exportar accesorios.
Uso: blender -b archivo.blend --python tools/blender/cajas_blend.py"""
import bpy

for ob in bpy.data.objects:
    if ob.type != 'MESH' or not ob.data.vertices:
        continue
    vs = ob.data.vertices
    mn = [min(v.co[i] for v in vs) for i in range(3)]
    mx = [max(v.co[i] for v in vs) for i in range(3)]
    cols = ','.join(c.name for c in ob.users_collection)
    print(f'CAJA {ob.name!r} col={cols!r} padre={ob.parent.name if ob.parent else ""!r} tipo_padre={ob.parent_type} hueso={ob.parent_bone!r} '
          f'min={[round(x, 3) for x in mn]} max={[round(x, 3) for x in mx]} v={len(vs)}')
