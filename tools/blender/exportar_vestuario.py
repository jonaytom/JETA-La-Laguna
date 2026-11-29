"""Exporta las tallas y las prendas de Blender con el esqueleto del juego."""
import base64
import json
import math
import struct
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector

args = sys.argv[sys.argv.index('--')+1:]
out, source, library = map(Path, args)
out.mkdir(parents=True, exist_ok=True)
data = json.loads(source.read_text(encoding='utf-8'))
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene


def unpack(fmt, data):
    return list(struct.iter_unpack(fmt, base64.b64decode(data)))


def mat(name, rgb, roughness):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    bsdf.inputs['Base Color'].default_value = (*rgb, 1)
    bsdf.inputs['Roughness'].default_value = roughness
    return m




def mesh(name, vertices, faces, materials):
    m = bpy.data.meshes.new(name)
    m.from_pydata(vertices, [], faces)
    m.update()
    o = bpy.data.objects.new(name, m)
    scene.collection.objects.link(o)
    for material in materials:
        m.materials.append(material)
    for poly in m.polygons:
        poly.use_smooth = True
    return o


def basis_motion(sex):
    b = data['bodies'][sex]
    p = next(p for p in b['parts'] if p['k'] == 'body')
    verts = [Vector(tuple(n/4000 for n in v)) for v in unpack('<3h', p['p'])]
    normals = [Vector(tuple(n/127 for n in v)).normalized() for v in unpack('<3b', p['n'])]
    triangles = unpack('<3H', p['i'])
    inverses = [
        Matrix(tuple(tuple(v[col*4+row] for col in range(4)) for row in range(4)))
        for v in unpack('<16f', b['ibm'])
    ]
    morph = b.get('morph', {}).get('normal')
    if morph:
        for v, (dx,dy,dz) in zip(verts, unpack('<3b', morph)):
            v += Vector((dx,dy,dz))*(.7/800)
    weights = []
    for j, w in zip(unpack('4B',p['ji']), unpack('4B',p['jw'])):
        weights.append({i:n/sum(w) for i,n in zip(j,w) if n})
    return verts,normals,weights,triangles,inverses


def register_weights(ob, weights):
    names=data['skel']
    groups={i:ob.vertex_groups.new(name=names[i]['n']) for i in sorted({k for weights_at_vertex in weights for k,w in weights_at_vertex.items() if w>0})}
    for i,weights_at_vertex in enumerate(weights):
        top=sorted(((idx,w) for idx,w in weights_at_vertex.items() if w>0),key=lambda p:p[1],reverse=True)[:4]
        total=sum(w for _,w in top)
        for idx,w in top:
            groups[idx].add([i],w/total,'REPLACE')


from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
from functools import lru_cache
import bmesh
import os


def ramp(low,high,value):
    t=max(0,min(1,(value-low)/(high-low)))
    return t*t*(3-2*t)

def bell(value,center,width):
    return math.exp(-.5*((value-center)/width)**2)

names=[b['n'] for b in data['skel']]
torso_names={'pelvis','spine_01','spine_02','spine_03'}

@lru_cache()
def anatomy(sex):
    body=data['bodies'][sex]
    part=next(p for p in body['parts'] if p['k']=='body')
    original=[Vector(tuple(v/4000 for v in row)) for row in unpack('<3h',part['p'])]
    normals=[Vector(row).normalized() for row in unpack('<3b',part['n'])]
    factors=[{j:w/sum(ww) for j,w in zip(jj,ww) if w}
             for jj,ww in zip(unpack('4B',part['ji']),unpack('4B',part['jw']))]
    indices=unpack('<3H',part['i'])
    morph={key:[Vector(row)/800 for row in unpack('<3b',body['morph'][key])]
           for key in ('normal','fat','xfat','sfat')}
    normal=[p+.7*m for p,m in zip(original,morph['normal'])]
    current=[p+.6*n+a+b+c for p,n,a,b,c in zip(original,morph['normal'],morph['fat'],morph['xfat'],morph['sfat'])]
    localized=[]
    regions={}
    for i,(p,n,w) in enumerate(zip(normal,normals,factors)):
        x,y,z=p
        k=.978 if sex=='f' else 1
        height=y/k

        def bone(field):
            return sum(weight for j,weight in w.items() if field(names[j]))

        torso=bone(lambda n:n in torso_names)
        arm=bone(lambda n:n.startswith('upperarm'))
        forearm=bone(lambda n:n.startswith('lowerarm'))
        thigh=bone(lambda n:n.startswith('thigh'))
        calf=bone(lambda n:n.startswith('calf'))
        front=ramp(-.015,.106,z)
        rear=ramp(.015,.13,-z)
        lateral=ramp(.032,.168,abs(x))
        trunk=(1-ramp(.205,.292,abs(x)))*(1-ramp(1.345,1.525,height))
        waist=bell(height,1.105,.162)*ramp(.84,.98,height)*trunk
        hips=bell(height,.968,.111)*ramp(.76,.89,height)*trunk
        chest=bell(height,1.294,.090)*ramp(1.14,1.24,height)*trunk
        belly=(.118 if sex=='m' else .105)*waist*front
        hip_rear=(.064 if sex=='f' else .057)*hips*rear
        torso_x=math.copysign((.046*waist+.040*hips+.017*chest)*lateral,x)
        if sex=='f':
            flank=bell(height,1.113,.091)*ramp(1.004,1.072,height)*(1-ramp(1.216,1.325,height))
            flank*=ramp(.055,.135,abs(x))*trunk
            torso_x+=math.copysign(.057*flank,x)
        lumbar=(.078 if sex=='f' else .059)*bell(height,1.155,.086)*trunk
        lumbar*=ramp(.017,.069,-z)*(1-ramp(.092,.184,abs(x)))
        upper_chest=bell(height,1.335,.087)*trunk*torso
        torso_z=belly-.053*waist*rear-hip_rear+.033*chest*front-.020*chest*rear-lumbar
        torso_z+=upper_chest*(.024*front-.008*rear)
        bust_drop=0
        if sex=='f':
            chest_support=sum(weight for j,weight in w.items() if names[j] in ('spine_02','spine_03'))
            bust=bell(height,1.309,.073)*ramp(1.174,1.255,height)*(1-ramp(1.378,1.447,height))
            bust*=ramp(.024,.071,abs(x))*(1-ramp(.135,.19,abs(x)))
            bust*=ramp(.035,.110,z)*chest_support
            torso_z+=.032*bust
            bust_drop=.024*bust
        shoulder_width=ramp(1.344,1.455,height)*(1-ramp(1.524,1.600,height))
        shoulder_width*=ramp(.088,.190,abs(x))*(1-ramp(.281,.421,abs(x)))
        shoulder_x=math.copysign(.024*shoulder_width,x)
        leg_envelope=thigh*ramp(.43,.69,height)*(1-ramp(.91,1.10,height))
        calf_belly=.036*calf*bell(height,.342,.078)*ramp(.205,.286,height)*(1-ramp(.411,.477,height))
        calf_delta=Vector((n.x,0,n.z))*calf_belly
        upper_arm=(.060 if sex=='f' else .055)*arm*bell(abs(x),.353,.078)*ramp(.247,.305,abs(x))*(1-ramp(.420,.480,abs(x)))
        forearm_start=.430 if sex=='m' else .388
        lower_arm=.024*forearm*bell(abs(x),forearm_start+.088,.083)
        lower_arm*=ramp(forearm_start,forearm_start+.064,abs(x))
        lower_arm*=1-ramp(.602 if sex=='m' else .554,.692 if sex=='m' else .630,abs(x))
        thigh_center=math.copysign(.112,x)
        outer_extra=.22*ramp(.091,.173,abs(x))
        leg_x=(x-thigh_center)*(.33+outer_extra)*leg_envelope
        leg_z=(z+.045)*.49*leg_envelope
        arm_radial=Vector((.24*n.x,n.y,n.z))*(upper_arm+lower_arm)
        delta=Vector((torso_x+shoulder_x+leg_x, -.014*waist*front-bust_drop, torso_z+leg_z))+arm_radial+calf_delta
        localized.append(p+delta)

        dominant=names[max(w,key=w.get)]
        if dominant=='Head':
            region='Cabeza'
        elif dominant.startswith(('hand','index','middle','ring','pinky','thumb')):
            region='Manos'
        elif dominant.startswith(('foot','ball')):
            region='Pies'
        elif dominant.startswith('calf') and height<.36:
            region='Tibias'
        elif height>1.45 and dominant.startswith(('clavicle','upperarm','spine')):
            region='Hombros'
        elif dominant.startswith(('upperarm','lowerarm')):
            region='Brazos'
        elif dominant.startswith('thigh') and .60<height<.91:
            region='Muslos'
        elif torso>.65 and 1.0<height<1.22 and z>.035:
            region='Abdomen'
        elif torso>.65 and .87<height<1.03 and z<-.035:
            region='Glúteos'
        elif torso>.65 and 1.22<height<1.39 and z>.04:
            region='Pecho'
        else:
            continue
        regions.setdefault(region,[]).append(i)
    # Weld UV seam duplicates for smoothing the offset field without changing gameplay topology.
    welded={}
    ids=[]
    for p in original:
        key=tuple(round(c*4000) for c in p)
        ids.append(welded.setdefault(key,len(welded)))
    positions=[Vector((0,0,0)) for _ in welded]
    counts=[0]*len(welded)
    neighbors=[set() for _ in welded]
    for i,j in enumerate(ids):
        positions[j]+=localized[i]-normal[i]
        counts[j]+=1
    for tri in indices:
        a,b,c=(ids[i] for i in tri)
        for u,v in ((a,b),(b,c),(c,a)):
            if u!=v:
                neighbors[u].add(v)
                neighbors[v].add(u)
    offsets=[p/n for p,n in zip(positions,counts)]
    for _ in range(7):
        saved=offsets.copy()
        for i,adjacent in enumerate(neighbors):
            if adjacent:
                average=sum((saved[j] for j in adjacent),Vector((0,0,0)))/len(adjacent)
                offsets[i]=saved[i].lerp(average,.52)
    protected=('Head','hand','index','middle','ring','pinky','thumb','foot','ball')
    localized=[p+Vector(tuple(round(c*800)/800 for c in offsets[j]))
               if not names[max(w,key=w.get)].startswith(protected) else p.copy()
               for p,w,j in zip(normal,factors,ids)]
    return normal,current,localized,indices,factors,regions

basis_game=basis_motion

def blender_pos(p):
    return Vector((p.x,-p.z,p.y))

def game_pos(p):
    return Vector((p.x,p.z,-p.y))


# Variantes de complexión. Las siete mallas conservan el orden de vértices y los pesos del juego.
SIZES=[
    ('superSlim','Muy delgado'),
    ('extraSlim','Delgado'),
    ('normal','Estándar'),
    ('athletic','Atlético'),
    ('fat','Voluminoso'),
    ('extraFat','XL'),
    ('superFat','XXL'),
]


def face_offsets(sex,vertices,weights):
    """Local changes around the cheek and the underside of the jaw in bind space."""
    jaw_height,cheek_height=(1.515,1.601) if sex=='f' else (1.555,1.642)
    offsets={}
    for p,skin_weights in zip(vertices,weights):
        key=tuple(round(c*4000) for c in p)
        if key in offsets:
            continue
        x,y,z=p
        lateral=abs(x)
        face=sum(w for j,w in skin_weights.items() if names[j] in ('Head','neck_01'))
        if not face:
            offsets[key]=(Vector((0,0,0)),Vector((0,0,0)))
            continue
        cheek=bell(y,cheek_height,.025)*ramp(cheek_height-.052,cheek_height-.030,y)
        cheek*=1-ramp(cheek_height+.020,cheek_height+.045,y)
        cheek*=ramp(.044,.061,lateral)*(1-ramp(.076,.092,lateral))*ramp(.005,.037,z)
        mouth_height=1.584 if sex=='f' else 1.623
        mouth_corner=bell(y,mouth_height,.017)*(1-ramp(.043,.056,lateral))*ramp(.039,.055,z)
        cheek*=1-mouth_corner
        jaw=bell(y,jaw_height,.021)*ramp(jaw_height-.044,jaw_height-.024,y)
        jaw*=1-ramp(jaw_height+.019,jaw_height+.034,y)
        jaw*=ramp(-.035,.012,z)*(1-ramp(.063,.090,z))*(1-ramp(.047,.073,lateral))
        round_cheek=Vector((math.copysign(.011*cheek,x),-.003*cheek,.008*cheek))
        # A shallow fold occupies the soft area below the mandible and tapers into the throat.
        under_chin=ramp(jaw_height-.065,jaw_height-.032,y)*(1-ramp(jaw_height-.006,jaw_height+.025,y))
        under_chin*=ramp(-.059,-.011,z)*(1-ramp(.020,.049,z))*(1-ramp(.035,.069,lateral))
        round_jaw=Vector((0,-.003*under_chin,.011*under_chin))
        lean_cheek=Vector((-math.copysign(.009*cheek,x),0,-.007*cheek))
        lean_jaw=Vector((-math.copysign(.002*jaw,x),.003*jaw,-.006*jaw))
        neck_center=jaw_height-(.025 if sex=='f' else .030)
        band=ramp(neck_center-.066,neck_center-.027,y)
        band*=1-ramp(neck_center+.019,neck_center+.065,y)
        radial=Vector((x,0,z+(.050 if sex=='f' else .055)))
        neck=band*(1-ramp(.076,.122,radial.length))
        neck*=1-ramp(jaw_height-.019,jaw_height+.012,y)*ramp(.018,.044,z)
        radial.normalize()
        offsets[key]=((lean_cheek+lean_jaw)*face-radial*(.006*neck),
                      (round_cheek+round_jaw)*face+radial*(.008*neck))
    return [offsets[tuple(round(c*4000) for c in p)] for p in vertices]


def size_geometries(sex):
    study_base,_,localized,triangles,weights,_=anatomy(sex)
    body=data['bodies'][sex]
    part=next(p for p in body['parts'] if p['k']=='body')
    base=[Vector(tuple(c/4000 for c in packed)) for packed in unpack('<3h',part['p'])]
    shapes={k:[Vector(v)/800 for v in unpack('<3b',body['morph'][k])]
            for k in ('normal','slim','sslim')}
    geometries={
        'superSlim':[p+a+b for p,a,b in zip(base,shapes['slim'],shapes['sslim'])],
        'extraSlim':[p+a for p,a in zip(base,shapes['slim'])],
        'normal':[p+a for p,a in zip(base,shapes['normal'])],
        'athletic':base,
    }
    normals=[Vector(n).normalized() for n in unpack('<3b',part['n'])]
    for key,level in [('extraSlim',.62),('superSlim',1.0)]:
        slender=[]
        k=.978 if sex=='f' else 1
        for point,ref,n,skin_weights in zip(geometries[key],base,normals,weights):
            x,y,z=ref
            height=y/k
            spread=ramp(.075,.180,abs(x))*(1-ramp(.31,.475,abs(x)))
            shoulder=ramp(1.299,1.463,height)*(1-ramp(1.535,1.61,height))
            delta=Vector((-math.copysign(.034*spread*shoulder,x),0,0))
            if any(names[j].startswith('lowerarm_') for j in skin_weights):
                end=.680 if sex=='m' else .621
                fade=bell(abs(x),.535 if sex=='m' else .480,.080)*(1-ramp(end-.050,end,abs(x)))
                delta+=Vector((0,-n.y,-n.z))*.008*fade*sum(w for j,w in skin_weights.items() if names[j].startswith('lowerarm_'))
            if any(names[j].startswith('thigh_') for j in skin_weights):
                delta+=Vector((-n.x,0,-n.z))*.009*bell(height,.77,.128)*ramp(.015,.068,abs(x))*sum(w for j,w in skin_weights.items() if names[j].startswith('thigh_'))
            if any(names[j].startswith('calf_') for j in skin_weights):
                delta+=Vector((-n.x,0,-n.z))*.007*bell(height,.337,.061)*ramp(.193,.267,height)*sum(w for j,w in skin_weights.items() if names[j].startswith('calf_'))
            if any(names[j] in ('spine_02','spine_03') for j in skin_weights):
                delta.z-=.012*bell(height,1.321,.082)*ramp(.014,.073,z)*sum(w for j,w in skin_weights.items() if names[j] in ('spine_02','spine_03'))
            slender.append(point+Vector(tuple(round(800*c*level)/800 for c in delta)))
        geometries[key]=slender
    # Use the approved standard topology and interpolate soft-tissue volume independently of the rig.
    for key,strength in [('fat',.39),('extraFat',.68),('superFat',1.0)]:
        geometries[key]=[normal+Vector(tuple(round(component*strength*800)/800 for component in target-src))
                         for normal,src,target in zip(geometries['normal'],study_base,localized)]
    contours=face_offsets(sex,base,weights)
    for key,side,strength in [('superSlim',0,1),('extraSlim',0,.60),
                              ('fat',1,.40),('extraFat',1,.72),('superFat',1,1)]:
        geometries[key]=[v+Vector(tuple(round(c*strength*800)/800 for c in options[side]))
                         for v,options in zip(geometries[key],contours)]
    if sex=='m':
        spine={'spine_01','spine_02','spine_03','neck_01'}
        profile=[]
        for p,w in zip(base,weights):
            follow=sum(value for i,value in w.items() if names[i] in spine)
            height=ramp(1.195,1.323,p.y)*(1-ramp(1.480,1.570,p.y))
            midline=1-ramp(.075,.202,abs(p.x))
            back=ramp(.044,.122,-p.z)
            depth=.014*height*midline*back*follow
            profile.append(Vector((0,0,round(depth*800)/800)))
        for key,points in geometries.items():
            geometries[key]=[p+delta for p,delta in zip(points,profile)]
    return geometries,triangles,weights


def size_collection(name):
    collection=bpy.data.collections.new(name)
    scene.collection.children.link(collection)
    return collection


def hide_layer(collection):
    included=bpy.context.view_layer.layer_collection.children[collection.name]
    included.hide_viewport=True


def move_to(obj,collection):
    scene.collection.objects.unlink(obj)
    collection.objects.link(obj)


from collections import defaultdict
from itertools import chain

PATTERNS = {
    'm':[
     ('Camisa','Camiseta basica/Camiseta basica.blend','Camiseta básica','masculino'),
     ('Vaqueros','Jeans ajustados/Jeans ajustados.blend','Jeans ajustados','masculino.001'),
     ('Baloncesto','Tirantes y prendas cortas/Tirantes y prendas cortas.blend','Camiseta de baloncesto','editable'),
     ('Corto','Tirantes y prendas cortas/Tirantes y prendas cortas.blend','Pantalón corto','editable'),
     ('Running','Calzado basico/Calzado basico.blend','Zapatillas de running','masculino'),
     ('Diario','Calzado basico/Calzado basico.blend','Zapatos de diario','masculino')],
    'f':[
     ('Camisa','Camiseta basica/Camiseta basica.blend','Camiseta básica','femenino'),
     ('Vaqueros','Jeans ajustados/Jeans ajustados.blend','Jeans ajustados','femenino.001'),
     ('Tirantes','Tirantes y prendas cortas/Tirantes y prendas cortas.blend','Camiseta de tirantes','editable'),
     ('Falda','Tirantes y prendas cortas/Tirantes y prendas cortas.blend','Minifalda','editable'),
     ('Running','Calzado basico/Calzado basico.blend','Zapatillas de running','femenino'),
     ('Tacón','Calzado basico/Calzado basico.blend','Zapatos de tacón alto','femenino')],
}


def load_pattern(file,prefix,fragment):
    with bpy.data.libraries.load(str(library/file),link=False) as (src,dst):
        found=[n for n in src.objects if n.startswith(prefix) and fragment in n]
        assert len(found)==1,(file,found)
        dst.objects=found
    return dst.objects[0]

def blend_weights(ob):
    converted={g.index:names.index(g.name) for g in ob.vertex_groups}
    return [{converted[g.group]:g.weight for g in v.groups} for v in ob.data.vertices]

def paint_preview(original,copy):
    for to,fr in zip(copy.data.polygons,original.data.polygons):
        to.material_index=fr.material_index
    for source in original.modifiers:
        if source.type=='SUBSURF':
            m=copy.modifiers.new(source.name,'SUBSURF')
            m.levels=source.levels
            m.render_levels=source.render_levels
        elif source.type=='SOLIDIFY':
            m=copy.modifiers.new(source.name,'SOLIDIFY')
            m.thickness=source.thickness
            m.offset=source.offset
        elif source.type=='BEVEL':
            m=copy.modifiers.new(source.name,'BEVEL')
            m.width=source.width
            m.segments=source.segments
            m.limit_method=source.limit_method

def skirt_clearance(points,surface,axis):
    shifts=[]
    directions=[]
    for p in points:
        center=Vector(axis(p))
        direction=(p-center).normalized()
        hit,_,_,_=surface.ray_cast(center+.55*direction,-direction,.55)
        shifts.append(max(0,(hit-p).dot(direction)+.017) if hit else 0)
        directions.append(direction)
    for _ in range(2):
        before=shifts.copy()
        for i,v in enumerate(before):
            r,c=divmod(i,64)
            adjacent=[r*64+(c+1)%64,r*64+(c-1)%64]
            if r:
                adjacent.append(i-64)
            if i+64<len(before):
                adjacent.append(i+64)
            shifts[i]=max(v,.74*sum(before[j] for j in adjacent)/len(adjacent))
    return [p+d*v for p,d,v in zip(points,directions,shifts)]

def leg_surface(points,tris,weights):
    ids={i for i,n in enumerate(names) if n=='pelvis' or n=='spine_01' or n.startswith('thigh_')}
    limb=[face for face in tris if all(sum(w for j,w in weights[k].items() if j in ids)>.62 for k in face)]
    return BVHTree.FromPolygons(points,limb,all_triangles=True)


def heel_foot_pose(p):
    x,h,z=p
    lift=(.011+.42*max(0,.079-z))*(1-ramp(.060,.155,h))
    return Vector((x,h+lift,z))


def shaped_heels(original,rest,body_weights):
    foot_bones={i for i,n in enumerate(names) if n.startswith(('foot_','ball_'))}
    foot=[p for p,w in zip(rest,body_weights) if p.x>0 and p.y<.073
          and sum(v for i,v in w.items() if i in foot_bones)>.42]
    assert len(foot)>60
    rear=min(p.z for p in foot)
    toe=max(p.z for p in foot)
    sections=[rear-.006,rear+.003]+[rear+(toe-rear)*t for t in (.085,.17,.28,.41,.54,.65,.75,.84,.92,.97)]+[toe+.004,toe+.007]
    points=[]
    faces=[]
    materials=[]
    bindings=[]
    def add(p,side,rigid=False):
        points.append(blender_pos(Vector((p[0]*side,p[1],p[2]))))
        side_name='l' if side>0 else 'r'
        ball=.46*ramp(.027,.118,p[2]) if not rigid else 0
        bindings.append({names.index('foot_'+side_name):1-ball,names.index('ball_'+side_name):ball})
        return len(points)-1

    def quad(a,b,c,d,material,side):
        face=(a,b,c,d)
        faces.append(face if side>0 else face[::-1])
        materials.append(material)

    for side in (1,-1):
        loops=[]
        for k,z in enumerate(sections):
            local=[p for p in foot if abs(p.z-z)<.013]
            if not local:
                local=sorted(foot,key=lambda p:abs(p.z-z))[:12]
            left=min(p.x for p in local)-.006
            right=max(p.x for p in local)+.006
            if k in (0,len(sections)-1):
                center=(left+right)*.5
                taper=.48 if k==0 else .23
                left=center+(left-center)*taper
                right=center+(right-center)*taper
            floor=max(.004,.004+.42*max(0,.079-z))
            body_top=max(heel_foot_pose(p).y for p in local)
            heel_wall=1-ramp(rear+.010,rear+.082,z)
            toe_fill=ramp(.025,.088,z)
            side_height=max(floor+.018+.028*heel_wall,body_top+.003)*toe_fill+(floor+.018+.028*heel_wall)*(1-toe_fill)
            if k>=len(sections)-2:
                side_height=max(floor+.016,side_height-(.006 if k==len(sections)-2 else .013))
            edge=(left,right,floor,side_height)
            loops.append((z,edge,body_top))
        # Underneath, platform side and rounded leather topline.
        rings=[]
        for z,(left,right,floor,rim),top in loops:
            rings.append([add(p,side) for p in (
                (left+.003,floor-.004,z),(right-.003,floor-.004,z),
                (left,floor+.003,z),(right,floor+.003,z),
                (left+.004,rim,z),(right-.004,rim,z),
                (left+.007,rim-.001,z),(right-.007,rim-.001,z))])
        for k,(a,b) in enumerate(zip(rings,rings[1:])):
            quad(a[0],b[0],b[1],a[1],3,side)
            quad(a[0],a[2],b[2],b[0],3,side)
            quad(a[1],b[1],b[3],a[3],3,side)
            quad(a[2],a[4],b[4],b[2],0,side)
            quad(a[3],b[3],b[5],a[5],0,side)
            quad(a[4],a[6],b[6],b[4],1,side)
            quad(a[5],b[5],b[7],a[7],1,side)
        a=rings[0]
        quad(a[2],a[3],a[5],a[4],0,-side)
        # Closed vamp. Interior foot points are covered by a shell built around the same sections.
        roof=[]
        for k,(z,(left,right,floor,rim),foot_top) in enumerate(loops):
            if z<.020:
                continue
            crown=max(foot_top+.009,rim+.003)-.013*(1-ramp(.020,.068,z))
            crown=max(crown,rim+.001)
            if k==len(loops)-1:
                crown=max(floor+.017,rim+.001)
            row=[rings[k][4]]
            for j in range(1,8):
                t=j/8
                x=left+.004+(right-left-.008)*t
                h=rim+(crown-rim)*math.sin(math.pi*t)**.54
                row.append(add((x,h,z),side))
            row.append(rings[k][5])
            roof.append(row)
        for a,b in zip(roof,roof[1:]):
            for j in range(len(a)-1):
                quad(a[j],b[j],b[j+1],a[j+1],0,side)
        front_face=(rings[-1][2],rings[-1][3],*reversed(roof[-1]))
        faces.append(front_face if side>0 else tuple(reversed(front_face)))
        materials.append(0)
        # Slim heel and rubber tip.
        center=sum(p.x for p in foot if p.z<rear+.036)/len([p for p in foot if p.z<rear+.036])
        z_heel=rear+.027
        rings=[]
        for h,z,w in [(.002,z_heel-.008,.009),(.010,z_heel-.008,.010),(.058,z_heel,.012),
                      (.004+.42*(.079-z_heel),z_heel,.019),(.012+.42*(.079-z_heel),z_heel,.021)]:
            rings.append([add((center+w*math.cos(2*math.pi*j/16),h,z+.82*w*math.sin(2*math.pi*j/16)),side,True) for j in range(16)])
        for level,(a,b) in enumerate(zip(rings,rings[1:])):
            for j in range(16):
                k=(j+1)%16
                quad(a[j],b[j],b[k],a[k],3 if level==0 else 0,side)
        faces.extend([tuple(rings[0][::-1]),tuple(rings[-1])])
        materials.extend((3,0))
    ob=mesh('Femenino | Tacón | horma del pie',points,faces,list(original.data.materials))
    register_weights(ob,bindings)
    for face,material in zip(ob.data.polygons,materials):
        face.material_index=material
    bevel=ob.modifiers.new('Redondeo del cuero','BEVEL')
    bevel.width=.003
    bevel.segments=3
    bevel.limit_method='ANGLE'
    ob.asset_mark()
    return ob

assets=size_collection('Prendas ajustadas por talla | reposo')
fitted={}
source_bodies={}
for sex,sex_label in [('m','Masculino'),('f','Femenino')]:
    bodies,tris,body_weights=size_geometries(sex)
    rest,_,_,_,_=basis_game(sex)
    source_bodies[sex]=(bodies,tris,body_weights)
    mapping=BVHTree.FromPolygons(rest,tris,all_triangles=True)
    footwear_tris=[face for face in tris if all(rest[j].y<.161 for j in face)]
    footwear_map=BVHTree.FromPolygons(rest,footwear_tris,all_triangles=True)
    for category,file,prefix,fragment in PATTERNS[sex]:
        original=load_pattern(file,prefix,fragment)
        original.name=sex_label+' | '+category+' | patrón'
        shoe=category in ('Running','Diario','Tacón')
        if category=='Tacón':
            old=original
            original=shaped_heels(original,rest,body_weights)
            scene.collection.objects.unlink(original)
            bpy.data.objects.remove(old,do_unlink=True)
        coords=[game_pos(v.co) for v in original.data.vertices]
        vertex_weights=blend_weights(original)
        if shoe and category!='Tacón':
            fitted_feet=[]
            fitted_weights=[]
            foot_bones={i for i,n in enumerate(names) if n.startswith(('foot_','ball_'))}
            foot=[p for p,w in zip(rest,body_weights) if p.x>0 and p.y<.085
                  and sum(value for i,value in w.items() if i in foot_bones)>.42]
            sole_ids={i for face in original.data.polygons if face.material_index==3 for i in face.vertices}
            shell_points=[p for p in coords if p.x>0]
            shell_sole=[coords[i] for i in sole_ids if coords[i].x>0]
            source_rear=min(q.z for q in shell_sole)
            source_toe=max(q.z for q in shell_sole)
            target_rear=min(q.z for q in foot)-.008
            target_toe=max(q.z for q in foot)+(.015 if category=='Running' else .010)
            def section(sample,z):
                zone=[q.x for q in sample if abs(q.z-z)<.016]
                if not zone:
                    zone=[q.x for q in sorted(sample,key=lambda q:abs(q.z-z))[:12]]
                return (min(zone)+max(zone))*.5,(max(zone)-min(zone))*.5
            rings=[]
            for i in range(25):
                t=i/24
                src_z=source_rear+(source_toe-source_rear)*t
                out_z=target_rear+(target_toe-target_rear)*t
                cx,r=section(shell_points,src_z)
                cx2,r2=section(foot,out_z)
                margin=(.008 if category=='Running' else .005)
                width=1+(max(.88,min(1.21,(r2+margin)/max(.013,r)))-1)*ramp(.00,.12,t)
                rings.append((cx,cx2,width))
            for p,w in zip(coords,vertex_weights):
                x,h,z=p
                side=1 if x>=0 else -1
                t=max(0,min(1,(z-source_rear)/(source_toe-source_rear)))
                mapped_z=target_rear+(target_toe-target_rear)*t
                i=min(23,int(t*24))
                frac=t*24-i
                before,after,ratio=[a+(b-a)*frac for a,b in zip(rings[i],rings[i+1])]
                fit_x=after+(abs(x)-before)*ratio
                vamp=ramp(.009,.057,mapped_z)*ramp(.035,.078,h)
                lift=(.008 if category=='Running' else .012)*vamp
                adjusted=Vector((side*fit_x,h+lift,mapped_z))
                fitted_feet.append(adjusted)
                q,_,index,_=footwear_map.find_nearest(adjusted)
                face=footwear_tris[index]
                coeff=poly_3d_calc([rest[j] for j in face],q)
                mapped=defaultdict(float)
                for v,a in zip(face,coeff):
                    for bone,b in body_weights[v].items():
                        mapped[bone]+=max(0,a)*b
                for bone,b in w.items():
                    mapped[bone]=.80*mapped[bone]+.20*b
                for bone in tuple(mapped):
                    if bone not in w:
                        mapped[bone]*=.80
                trimmed=sorted(mapped.items(),key=lambda item:-item[1])[:4]
                total=sum(value for _,value in trimmed)
                fitted_weights.append({bone:value/total for bone,value in trimmed})
            coords=fitted_feet
            vertex_weights=fitted_weights
            for vertex,new in zip(original.data.vertices,coords):
                vertex.co=blender_pos(new)
            for group in original.vertex_groups.values():
                original.vertex_groups.remove(group)
            register_weights(original,vertex_weights)
            original['color_juego']='Variar el tejido o cuero del exterior. Suela, cordones y forro conservan su material.'
        binding=[]
        for point in coords:
            if shoe:
                continue
            hit,_,face_index,_=mapping.find_nearest(point)
            face=tris[face_index]
            coeff=poly_3d_calc([rest[j] for j in face],hit)
            binding.append(list(zip(face,coeff)))
        tags=[tuple(p.vertices) for p in original.data.polygons]
        for size,label in SIZES:
            if shoe:
                fitted[sex,size,category]=(original,coords,vertex_weights,tags)
                continue
            target=bodies[size]
            adjusted=[]
            for point,row in zip(coords,binding):
                offset=sum(((target[j]-rest[j])*w for j,w in row),Vector((0,0,0)))
                if category=='Falda':
                    # Keep fabric continuity across the opening between the two legs.
                    offset*=ramp(.70,.99,point.y)
                adjusted.append(point+offset)
            if category=='Falda':
                surface=leg_surface(target,tris,body_weights)
                adjusted=skirt_clearance(adjusted,surface,lambda p:(0,p.y,-.030))
            obj=mesh(sex_label+' | '+label+' | '+category,[blender_pos(p) for p in adjusted],tags,list(original.data.materials))
            paint_preview(original,obj)
            register_weights(obj,vertex_weights)
            obj.asset_mark()
            obj.asset_data.description='Ajuste de prueba en reposo. Conserva los pesos de la prenda.'
            move_to(obj,assets)
            obj.hide_render=True
            fitted[sex,size,category]=(obj,adjusted,vertex_weights,tags)
        if shoe:
            assets.objects.link(original)
            original.hide_render=True
            if category=='Tacón':
                original['color_juego']='Variar el cuero exterior y conservar el forro y la suela.'
        else:
            bpy.data.objects.remove(original,do_unlink=True)
hide_layer(assets)


import zlib
from array import array
def encoded(kind,values):
    packed=array(kind,values)
    return base64.b64encode(packed.tobytes()).decode('ascii')

def mask(category,points,triangles):
    def interior(p):
        x,y,z=p
        a=abs(x)
        if category=='Camisa':
            return ((1.074<y<1.405 and a<.200) or (1.386<y<1.506 and .162<a<.292))
        if category=='Baloncesto':
            return 1.060<y<1.345 and a<.116
        if category=='Tirantes':
            return 1.199<y<1.287 and a<.130
        if category=='Vaqueros':
            return .145<y<1.003 and a<.270
        if category=='Corto':
            return .652<y<1.005 and a<.270
        if category=='Falda':
            return .755<y<1.025 and a<.174
        if category=='Tacón':
            return y<.018 or (z>.044 and y<.040) or (z<-.085 and y<.032)
        if category in ('Running','Diario'):
            return y<.069-.022*ramp(.014,.119,z)
        return False
    eligible=[interior(v) for v in points]
    return [i for i,tri in enumerate(triangles) if all(eligible[j] for j in tri)]

payload={}
parts={}
for sex in ('m','f'):
    bodies,tris,weights=source_bodies[sex]
    group=payload[sex]={}
    for size,label in SIZES:
        pts=bodies[size]
        # Keep both source meshes and Blender's pose-fit coordinate system.
        base=next(p for p in data['bodies'][sex]['parts'] if p['k']=='body')
        source=unpack('<3h',base['p'])
        group[size]={'body':encoded('h',(round(p[i]*4000)-q[i] for p,q in zip(pts,source) for i in range(3))),
                     'height':round(max(p.y for p in pts)-min(p.y for p in pts),5),
                     'clothes':{},'masks':{}}
        for category,*_ in PATTERNS[sex]:
            mesh_key=f'{sex}/{size if category not in ("Running","Diario","Tacón") else "comun"}/{category}'
            obj,coords,binding,faces=fitted[sex,size,category]
            group[size]['clothes'][category]=mesh_key
            group[size]['masks'][category]=encoded('H',mask(category,pts,tris))
            if mesh_key in parts:
                continue
            # The original garment mesh keeps the weights and seam topology. Render normals
            # are recalculated by the game, with no topology changes after export.
            g=parts[mesh_key]={'p':encoded('h',(round(v*4000) for p in coords for v in p)),
                             'c':[[round(v,5) for v in m.diffuse_color[:3]] for m in obj.data.materials]}
            parts_by_material={}
            for face,poly in zip(faces,obj.data.polygons):
                dst=parts_by_material.setdefault(poly.material_index,[])
                for i in range(1,len(face)-1):
                    dst.extend((face[0],face[i],face[i+1]))
            groups=[]
            indices=[]
            for material,index in sorted(parts_by_material.items()):
                groups.append([len(indices),len(index),material])
                indices.extend(index)
            g['i']=encoded('H',indices)
            g['g']=groups
            bone_indices=[]
            bone_weights=[]
            for row in binding:
                entries=sorted(row.items(),key=lambda item:-item[1])[:4]
                total=sum(w for _,w in entries)
                quant=[round(255*w/total) for _,w in entries]
                quant[0]+=255-sum(quant)
                bone_indices.extend([j for j,_ in entries]+[0]*(4-len(entries)))
                bone_weights.extend(quant+[0]*(4-len(entries)))
            g['j']=encoded('B',bone_indices)
            g['w']=encoded('B',bone_weights)
raw=json.dumps({'bodies':payload,'parts':parts},ensure_ascii=False,separators=(',',':')).encode('utf-8')
packed=zlib.compress(raw,level=9)[2:-4]
(out/'vestuario.json').write_text(json.dumps({'n':len(raw),'z':base64.b64encode(packed).decode('ascii')},separators=(',',':')),encoding='utf-8')
print('Vestuario:',len(parts),'geometrías', len(packed),'bytes comprimidos')
