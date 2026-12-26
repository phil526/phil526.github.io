"""The copies in the tanks: the hunter's own build (make_hero.py's body, MakeHuman CC0), adrift, chin down, arms and
knees loose, in shorts and a breathing mask. One mesh with its colours on the points, for models/sleeper.glb.
    /tmp/bvenv/bin/python tools/make_sleeper.py [--look FILE]
    gltfpack -i tools/raw/sleeper.glb -o models/sleeper.glb -cc -kn -vpf"""
import sys, os, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, bpy
import make_hero as he
from make_hero import P, OBJ_G
from mathutils import Matrix, Vector
S = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
J = {k: np.array(he.joint(k), float) for k in ('l-shoulder', 'l-elbow', 'l-hand', 'l-upper-leg', 'l-knee', 'l-ankle', 'neck', 'pelvis')}
co = P.copy(); faces = OBJ_G['body']; top = co[sorted({i for f in faces for i in f})][:, 2].max()
rest = co.copy()
def turn(pts, w, about, axis, deg):
    R = np.array(Matrix.Rotation(math.radians(deg), 3, Vector(axis)));  # a share of the turn for each point, so joints stay round
    q = pts - about; out = pts.copy()
    for lo in np.linspace(.125, 1, 8):
        k = np.clip((w - (lo - .125)) / .125, 0, 1); r = np.array(Matrix.Rotation(math.radians(deg / 8), 3, Vector(axis))); q = q * (1 - k[:, None]) + (q @ r.T) * k[:, None]
    return about + q
for s in (1, -1):
    m = np.array((s, 1, 1)); j = {k: v * m for k, v in J.items()}; side = rest[:, 0] * s
    d = j['l-hand'] - j['l-shoulder']; L = np.linalg.norm(d); d /= L; t = (rest - j['l-shoulder']) @ d; off = np.linalg.norm(rest - j['l-shoulder'] - np.clip(t, 0, L * 1.4)[:, None] * d, axis=1); arm = S(-.02, .09, t) * S(.215, .175, off) * (side > J['l-shoulder'][0] * .75) * (rest[:, 2] > j['l-hand'][2] - .30)
    e = (j['l-elbow'] - j['l-shoulder']) @ d; fore = S(e - .05, e + .05, t) * arm; wrist = S(L - .03, L + .03, t) * arm
    # From the end of each limb inwards, so that every turn is about a joint that has not moved yet
    ax = np.cross(d, (0, -1, 0)); ax /= np.linalg.norm(ax)
    co = turn(co, wrist, j['l-hand'], ax, -24); co = turn(co, fore, j['l-elbow'], ax, 46 if s > 0 else 34); co = turn(co, arm, j['l-shoulder'], (0, 1, 0), 24 * s); co = turn(co, arm, j['l-shoulder'], (1, 0, 0), 16 if s > 0 else 9)
    leg = (side > 0) * (arm < .01); hip = S(j['l-upper-leg'][2] + .07, j['l-upper-leg'][2] - .10, rest[:, 2]) * leg * S(-.0, .03, side); knee = S(j['l-knee'][2] + .06, j['l-knee'][2] - .06, rest[:, 2]) * leg; foot = S(j['l-ankle'][2] + .04, j['l-ankle'][2] - .04, rest[:, 2]) * leg
    co = turn(co, foot, j['l-ankle'], (1, 0, 0), 38); co = turn(co, knee, j['l-knee'], (1, 0, 0), 34 if s > 0 else 20); co = turn(co, hip, j['l-upper-leg'], (1, 0, 0), -20 if s > 0 else -9)
head = S(J['neck'][2] - .03, J['neck'][2] + .07, rest[:, 2]) * (np.abs(rest[:, 0]) < .14); co = turn(co, head, J['neck'], (1, 0, 0), 24)
used = sorted({i for f in faces for i in f}); at = {i: k for k, i in enumerate(used)}
me = bpy.data.meshes.new('sleeper'); me.from_pydata([tuple(co[i]) for i in used], [], [[at[i] for i in f] for f in faces]); o = bpy.data.objects.new('sleeper', me); bpy.context.scene.collection.objects.link(o)
r = rest[used]; z = r[:, 2]; hipz = J['l-upper-leg'][2]; mouth = np.array(he.joint('mouth'), float); mouth[1] = r[(np.abs(r[:, 0]) < .02) & (np.abs(z - mouth[2]) < .012), 1].min(); armless = np.abs(r[:, 0]) < J['l-shoulder'][0] + .02
skin = np.tile(np.array((.44, .33, .27)), (len(r), 1)); n = np.sin(r[:, 0] * 37 + z * 21) * np.sin(z * 43 + r[:, 1] * 31); skin *= (1 + .07 * n)[:, None]
shorts = (z < hipz + .10) & (z > hipz - .16) & armless; skin[shorts] = (.035, .045, .05)
fromtop = top - z; hair = (fromtop < .115) & ((r[:, 1] > J['neck'][1] - .062) | (fromtop < .045)); skin[hair] = (.030, .026, .024)
c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[skin, np.ones(len(r))].ravel())
bpy.context.view_layer.objects.active = o; o.select_set(True); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = .15; bpy.ops.object.modifier_apply(modifier='d'); [setattr(f, 'use_smooth', True) for f in me.polygons]
# The mask: a cup over nose and mouth, a strap, and the stub its hose comes out of
R = np.array(Matrix.Rotation(math.radians(24), 3, 'X')); place = lambda p: tuple(J['neck'] + (np.array(p) - J['neck']) @ R.T)
def blob(p, size, col, rot=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=7, location=place(p), rotation=(math.radians(24 + rot), 0, 0)); q = bpy.context.object; q.scale = size; bpy.ops.object.transform_apply(location=False, scale=True, rotation=True)
    a = q.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', [*col, 1] * len(q.data.vertices)); [setattr(f, 'use_smooth', True) for f in q.data.polygons]; return q
bits = [blob(mouth + (0, .030, -.012), (.036, .044, .042), (.06, .07, .08)), blob(mouth + (0, -.014, -.024), (.015, .020, .015), (.30, .26, .10))]
for q in bits: q.select_set(True)
o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.join(); o.data.materials.clear(); o.data.materials.append(bpy.data.materials.new('sleeper'))
mid = (J['l-upper-leg'][2] + J['neck'][2]) / 2; o.data.transform(Matrix.Translation((0, 0, -mid))); print('tris', sum(len(f.vertices) - 2 for f in o.data.polygons), 'mask', np.array(place(mouth)) - (0, 0, mid), flush=True)
if '--look' in sys.argv:
    sc = bpy.context.scene; [bpy.data.objects.remove(x) for x in list(sc.objects) if x != o]; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.render.resolution_x, sc.render.resolution_y = 500, 900
    mt = o.data.materials[0]; mt.use_nodes = True; v = mt.node_tree.nodes.new('ShaderNodeVertexColor'); v.layer_name = 'Color'; mt.node_tree.links.new(v.outputs[0], mt.node_tree.nodes['Principled BSDF'].inputs[0])
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .4; l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = 90; l.location = (1.5, -2, 2); l.rotation_euler = (Vector((0, 0, 0)) - l.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(l)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50
    for i, a in enumerate((25, 80)): a = math.radians(a); cam.location = (math.sin(a) * 3.9, -math.cos(a) * 3.9, 0); cam.rotation_euler = (-cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = sys.argv[sys.argv.index('--look') + 1] + f'{i}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.join(HERE, 'raw', 'sleeper.glb'), export_format='GLB', use_selection=True, export_yup=True, export_materials='NONE', export_vertex_color='ACTIVE', export_all_vertex_colors=False)
