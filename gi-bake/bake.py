"""Bake two directional diffuse transport fields in an isolated Blender background job."""
import argparse, base64, gc, math, pathlib, sys, time
import bpy
import numpy as np
from mathutils import Vector

parser=argparse.ArgumentParser()
parser.add_argument('--directory', type=pathlib.Path, required=True)
parser.add_argument('--sun', type=float, nargs=3, required=True, metavar=('X','Y','Z'))
parser.add_argument('--step', type=float, default=2)
parser.add_argument('--samples', type=int, default=512)
parser.add_argument('--device', choices=['OPTIX','CUDA','CPU'], default='OPTIX')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
if args.step<=0 or not all(float(n/args.step).is_integer() for n in (120,220)):
    parser.error('Choose a horizontal probe spacing that divides both 120 and 220 metres')
t0=time.perf_counter()
def info(*values):
    print(f'GI {time.perf_counter()-t0:.2f}s', *values,flush=True)

# This script is intended only for blender --background --factory-startup.
if not bpy.app.background:
    raise RuntimeError('Run the bake in a new Blender process with --background')
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
prefs=bpy.context.preferences.addons['cycles'].preferences
if args.device!='CPU':
    prefs.compute_device_type=args.device
    prefs.refresh_devices()
    for device in prefs.devices:
        device.use=device.type==args.device
    if not any(device.use for device in prefs.devices):
        raise RuntimeError('Device unavailable, try --device CPU')
    scene.cycles.device='GPU'
else:
    scene.cycles.device='CPU'
scene.cycles.samples=args.samples
scene.cycles.use_adaptive_sampling=False
scene.cycles.use_denoising=False
scene.cycles.max_bounces=4
scene.cycles.diffuse_bounces=4
scene.cycles.glossy_bounces=0
scene.cycles.transmission_bounces=0
scene.cycles.seed=5080
scene.render.bake.target='VERTEX_COLORS'
scene.render.bake.use_clear=True
scene.render.bake.margin=0
scene.render.bake.use_pass_color=False
scene.render.bake.use_pass_indirect=True
info(args)

def triangles(name, verts):
    # Three.js coordinates can be passed through directly. Cycles handles
    # arbitrary gravity axes, the dome and the sun both stay Y-up.
    mesh=bpy.data.meshes.new(name)
    n=verts.size//3
    mesh.vertices.add(n)
    mesh.vertices.foreach_set('co',np.ascontiguousarray(verts,dtype=np.float32).ravel())
    mesh.loops.add(n)
    mesh.loops.foreach_set('vertex_index',np.arange(n,dtype=np.int32))
    mesh.polygons.add(n//3)
    mesh.polygons.foreach_set('loop_start',np.arange(0,n,3,dtype=np.int32))
    mesh.update(calc_edges=True)
    obj=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    return obj

def diffuse(name,use_color=False):
    m=bpy.data.materials.new(name)
    nt=m.node_tree
    if nt is None:
        m.use_nodes=True
        nt=m.node_tree
    shader=nt.nodes.new('ShaderNodeBsdfDiffuse')
    shader.inputs['Color'].default_value=(1.,1.,1.,1.)
    if use_color:
        vc=nt.nodes.new('ShaderNodeVertexColor')
        vc.layer_name='Reflectance'
        nt.links.new(vc.outputs[0],shader.inputs['Color'])
    nt.links.new(shader.outputs[0],nt.nodes['Material Output'].inputs[0])
    return m

def proxy():
    data=np.fromfile(args.directory/'gi-proxy.bin',dtype=np.dtype([('tri','<i2',(3,3)),('rgb','u1',(3,)),('kind','u1')]))
    pts=data['tri'].astype(np.float32)/256
    # A subdued sea plane supplies teal ground fill through the open arches.
    sea=np.array([[[-1300,-5,-1300],[1300,-5,1300],[1300,-5,-1300]],
                  [[-1300,-5,-1300],[-1300,-5,1300],[1300,-5,1300]]],dtype=np.float32)
    obj=triangles('Transport surfaces',np.concatenate([pts,sea]))
    attr=obj.data.color_attributes.new(name='Reflectance',type='FLOAT_COLOR',domain='CORNER')
    rgba=np.ones((len(pts)+2,3,4),np.float32)
    rgba[:-2,:,:3]=data['rgb'][:,None,:]/255
    rgba[-2:,:,:3]=[.026,.168,.222]
    attr.data.foreach_set('color',rgba.ravel())
    obj.data.materials.append(diffuse('Proxy diffuse',True))
    info('triangles',len(pts), 'bounds',pts.min((0,1)),pts.max((0,1)))

def probes():
    n=round(120/args.step);m=round(220/args.step)
    X=(np.arange(n)+.5)*args.step-60
    Z=(np.arange(m)+.5)*args.step-110
    j=np.arange(17)
    Y=.48+j*1.5+.5*np.maximum(0,j-6)**2
    z,y,x=np.meshgrid(Z,Y,X,indexing='ij')
    pos=np.stack((x,y,z),axis=-1).astype(np.float32)
    normals=np.eye(3,dtype=np.float32)
    normals=np.concatenate([normals,-normals],axis=0)
    # A tiny equilateral triangle faces each principal direction. Each corner
    # receives its own path-traced irradiance measurement in vertex baking.
    tx=np.roll(normals,1,axis=-1)
    ty=np.cross(normals,tx)
    unit=np.stack([tx,-.5*tx+.8660254*ty,-.5*tx-.8660254*ty],axis=1)
    pts=pos[...,None,None,:]+normals[:,None,:]*.052+unit*.026
    obj=triangles('Six-way probes',pts)
    attr=obj.data.color_attributes.new(name='Illumination',type='FLOAT_COLOR',domain='CORNER')
    obj.data.color_attributes.active_color=attr
    obj.data.materials.append(diffuse('White irradiance receiver'))
    # Never allow these measurement targets to block rays or become emitters.
    obj.visible_diffuse=False
    obj.visible_shadow=False
    obj.visible_glossy=False
    obj.visible_transmission=False
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active=obj
    obj.select_set(True)
    info('probes',pos.shape[:-1], 'triangles',len(obj.data.polygons),'heights',Y)
    return attr,pos.shape[:-1]

proxy()
attr,shape=probes()
gc.collect()
world=scene.world=bpy.data.worlds.new('Uniform white sky')
if world.node_tree is None: world.use_nodes=True
background=world.node_tree.nodes['Background']
background.inputs['Color'].default_value=(1,1,1,1)
sun=bpy.data.objects.new('Sun',bpy.data.lights.new(name='Sun',type='SUN'))
scene.collection.objects.link(sun)
sun.data.angle=.012
sun.data.energy=math.pi
sun.rotation_euler=(-Vector(args.sun)).normalized().to_track_quat('-Z','Y').to_euler()
fields={}
for kind in ['sky','bounce']:
    shade=kind=='sky'
    # A unit sky gives a white Lambertian surface 1. A pi-strength sun gives
    # it 1 at normal incidence. These responses multiply Three light intensities.
    sun.hide_render=shade
    background.inputs['Strength'].default_value=1. if shade else 0.
    scene.render.bake.use_pass_direct=shade
    info('baking',kind)
    bpy.ops.object.bake(type='DIFFUSE')
    raw=np.empty((len(attr.data),4),dtype=np.float32)
    attr.data.foreach_get('color',raw.ravel())
    field=raw[:,:3].reshape((*shape,6,3,3)).mean(axis=-2)
    del raw
    if not np.isfinite(field).all() or field.max()<.02:
        raise RuntimeError('No usable transport was baked')
    fields[kind]=field
    info(kind,field.shape,'range',field.min(),field.max(),'mean',field.mean((0,1,2,3)))

# Repair probes inside solid objects, then encode the six directional lobes.
sky,bounce=fields['sky'],fields['bounce']

Z,Y,X=sky.shape[:3]
assert bounce.shape==sky.shape
# Spatial averaging within the lattice. Never wrap across opposite walls.
def neighbors(source):
    result=np.zeros_like(source)
    total=np.zeros_like(source)
    for axis in [0,1,2]:
        for side in [-1,1]:
            src=[slice(None)]*3
            dst=src[:]
            src[axis]=slice(1,None) if side==1 else slice(None,-1)
            dst[axis]=slice(None,-1) if side==1 else slice(1,None)
            src,dst=tuple(src),tuple(dst)
            result[dst]+=source[src]
            total[dst]+=1.
    return result/total

# Inside a sealed structural element the white sky is almost completely
# absent. Extrapolate valid neighbours into the buried cells so a sample at
# the face of a column cannot interpolate with an unlit probe inside it.
bad=sky.mean((3,4))<.008
print('Buried probes',int(bad.sum()),'of',bad.size)
field=np.concatenate((sky,bounce),axis=-1)
while np.any(bad):
    valid=(~bad).astype(np.float32)
    n=neighbors(valid)
    ready=(n>0)&bad
    assert np.any(ready)
    field[ready]=neighbors(field*valid[...,None,None])[ready]/n[ready,None,None]
    bad[ready]=False

# Dampen isolated sample noise while retaining the light gradient at openings.
filtered=field*.84+neighbors(field)*.16
# [z, y, x, xyz+xyz-, sky.rgb bounce.rgb] -> [z, six slabs of y, two slabs of x, rgb].
atlas=filtered.reshape(Z,Y,X,2,3,2,3).transpose(0,5,4,1,3,2,6).reshape(Z,Y*6,X*2,3)
rgb=np.rint(255*np.sqrt(np.clip(atlas,0,1))).astype(np.uint8)
# Lossless delta stream over sqrt-encoded samples. Zig-zag nibble 15 escapes
# to a literal delta. Storing green and the two residuals reduces entropy.
seq=np.stack([rgb[...,1],rgb[...,0]-rgb[...,1],rgb[...,2]-rgb[...,1]],axis=0).ravel()
delta=np.diff(seq,prepend=np.uint8(0)).view(np.int8).astype(np.int16)
sym=np.where(delta<0,-2*delta-1,2*delta)
literal=sym>=15
idx=np.arange(len(sym))+2*np.cumsum(literal)-2*literal
stream=np.zeros(len(sym)+2*np.count_nonzero(literal)+(len(sym)%2),np.uint8)
stream[idx]=np.minimum(sym,15)
stream[idx[literal]+1]=sym[literal]>>4
stream[idx[literal]+2]=sym[literal]&15
data=base64.b64encode((stream[::2]*16+stream[1::2]).tobytes()).decode('ascii')
out=args.directory/'gi-data.js'
out.write_text('// Generated with node gi-bake/run.cjs. RGB diffuse transport excludes direct sun.\n'+
    f'// Cycles, {args.samples} samples per vertex, 4 diffuse bounces, direction {args.sun}\n'+
    f'export const GI_SIZE=[{X},{Y},{Z}];\n'+
    f"export const GI_DATA='{data}';\n",encoding='utf8')
print('Wrote',out.name,len(data),'encoded characters')
for axis,x,z in [('nave',-9.5,51),('pier',-11.5,39.),('arcade',-41,35),('gallery',39,8)]:
    probe=filtered[int((z+110)*Z/220),0 if axis!='gallery' else 6,int((x+60)*X/120)]
    print(axis,'floor sky+bounce',probe[1].round(3),'back',probe[5].round(3))
