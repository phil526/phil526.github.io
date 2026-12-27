# Builds Chapter 4's reusable 84 mm launcher (a generic recoilless-rifle style tube, no real brand) in Blender and
# exports tools/raw/launcher/launcher.glb. Run: ~/.bpyvenv/bin/python tools/make_launcher.py
# Metres. Blender Z up, muzzle towards +Y (glTF/game: muzzle towards -Z). Origin = the middle of the tube.
# Mesh names carry the material the game gives them: olive (UV'd for the stencil canvas), dark, steel, rubber, glass,
# red (the sight's dot), and warhead_* for the round sitting in the muzzle (hidden once it's fired).
import bpy, bmesh, math, os
from mathutils import Vector, Matrix

OUT = os.path.join(os.path.dirname(__file__), 'raw', 'launcher')
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
col = bpy.context.scene.collection

def obj(name, bm, smooth=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new(name, me); col.objects.link(o)
    key = name.split('_')[0]; m = bpy.data.materials.get(key) or bpy.data.materials.new(key); me.materials.append(m)
    if smooth:
        mod = o.modifiers.new('ws', 'WEIGHTED_NORMAL') if False else None
    return o

def lathe(name, prof, n=32, axis_pos=(0, 0), uvs=False, smooth=True):
    """prof: list of (y, r) along the Y axis; joined in order (can fold back for walls)."""
    bm = bmesh.new(); uvl = bm.loops.layers.uv.new('UVMap'); cx, cz = axis_pos
    rings = [[bm.verts.new(Vector((cx + r * math.sin(a), y, cz + r * math.cos(a)))) for a in [j / n * 2 * math.pi for j in range(n)]] for y, r in prof]
    ys = [p[0] for p in prof]; y0, y1 = min(ys), max(ys)
    for i in range(len(rings) - 1):
        for j in range(n):
            f = bm.faces.new((rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]))
            if uvs:
                for l, (ii, jj) in zip(f.loops, ((i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j))):
                    l[uvl].uv = (jj / n, (prof[ii][0] - y0) / (y1 - y0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj(name, bm, smooth)

def box(name, size, at, rot=(0, 0, 0), bevel=.004):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel: bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=2, affect='EDGES')
    m = Matrix.Translation(Vector(at)) @ (Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X'))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts)
    return obj(name, bm, smooth=False)

def torus(name, R, r, at, arc=math.pi * 2, rot=(0, 0, 0), seg=24, rs=8):
    bm = bmesh.new(); rings = []
    for i in range(seg + 1):
        t = arc * i / seg; c = Vector((R * math.cos(t), R * math.sin(t), 0)); d = Vector((math.cos(t), math.sin(t), 0))
        rings.append([bm.verts.new(c + d * r * math.cos(p) + Vector((0, 0, r * math.sin(p)))) for p in [k / rs * 2 * math.pi for k in range(rs)]])
    for i in range(seg):
        for k in range(rs): bm.faces.new((rings[i][k], rings[i][(k + 1) % rs], rings[i + 1][(k + 1) % rs], rings[i + 1][k]))
    m = Matrix.Translation(Vector(at)) @ (Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X'))
    bmesh.ops.transform(bm, matrix=m, verts=bm.verts); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj(name, bm)

# the tube: a front ring at the muzzle, the long olive body with two raised bands, a ribbed steel venturi flaring at the back.
# Open at both ends (the profile folds back inside as the bore wall).
R = .046
lathe('olive_tube', [(.47, R + .004), (.2, R), (-.38, R)], uvs=True)
lathe('steel_muzzle', [(.47, R - .006), (.47, R + .007), (.53, R + .007), (.535, R + .002), (.535, R - .007), (.45, R - .007)])
for y in (.28, -.02, -.3):
    lathe('dark_band%d' % int(y * 100 + 100), [(y + .018, R), (y + .016, R + .005), (y - .016, R + .005), (y - .018, R)])
vent = [(-.38, R + .001)]
for i in range(5):                                       # ribs on the venturi cone
    y = -.4 - i * .035; r = R + .003 + i * .006; vent += [(y + .006, r), (y, r + .006), (y - .012, r + .006), (y - .018, r)]
vent += [(-.6, .082), (-.61, .084), (-.615, .08), (-.6, .07), (-.45, R - .004), (-.38, R - .006)]
lathe('steel_venturi', vent)
lathe('black_bore', [(.535, R - .007), (-.6, R - .006)], smooth=True)   # the dark inside of the bore (seen down the muzzle)

# shoulder piece: a curved rubber pad under the tube behind the grip, on a dark bracket
box('dark_shoulderbracket', (.03, .16, .05), (0, -.17, -.07))
box('rubber_shoulderpad', (.07, .22, .045), (0, -.17, -.1), bevel=.015)
# front grip and pistol grip with its trigger guard and trigger
box('dark_frontgripmount', (.03, .05, .03), (0, .3, -.06))
lathe('rubber_frontgrip', [(-.0, .018), (-.11, .02)], n=14, axis_pos=(0, 0)).rotation_euler = (0, 0, 0)
fg = col.objects['rubber_frontgrip']; fg.rotation_euler = (math.pi / 2, 0, 0); fg.location = (0, .3, -.07)
box('dark_gripbase', (.034, .06, .035), (0, .02, -.065))
box('rubber_pistolgrip', (.03, .045, .11), (0, .0, -.12), rot=(-.28, 0, 0), bevel=.008)
torus('steel_guard', .028, .004, (0, .045, -.075), arc=math.pi, rot=(0, math.pi / 2, math.pi / 2))
box('steel_trigger', (.006, .01, .025), (0, .05, -.088), rot=(.3, 0, 0), bevel=.001)
# carry handle across the top, the sight bracket on the left with a reflex sight
torus('dark_handle', .055, .007, (0, .12, R + .002), arc=math.pi, rot=(math.pi / 2, 0, math.pi / 2), seg=16)
for y in (.065, .175): box('dark_handlefoot%d' % int(y * 1000), (.018, .018, .012), (0, y, R + .003))
box('dark_sightbracket', (.05, .07, .016), (-.042, -.06, .03))
box('dark_sightbody', (.032, .075, .038), (-.075, -.06, .05), bevel=.006)
lathe('dark_sighthood', [(-.02, .02), (-.02, .022), (-.1, .022), (-.1, .02)], n=20, axis_pos=(-.075, .072))
lathe('glass_sightlens', [(-.028, .0), (-.028, .019)], n=20, axis_pos=(-.075, .072), smooth=False)
lathe('red_dot', [(-.03, .0), (-.03, .0025)], n=8, axis_pos=(-.075, .072), smooth=False)
# the round in the muzzle: olive body, a long ogive nose, a steel fuse tip
lathe('warhead_body', [(.5, .041), (.56, .042), (.6, .045), (.62, .045)], n=28, uvs=False)
og = [(.62, .045)] + [(.62 + .2 * k, .045 * (1 - k ** 1.6) ** .9 + .006) for k in [i / 10 for i in range(1, 11)]]
lathe('warhead_nose', og, n=28)
lathe('warhead_fuse', [(.82, .007), (.835, .006), (.84, .0)], n=12)

bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'launcher.glb'), export_format='GLB', export_apply=True, export_materials='PLACEHOLDER', export_yup=True)
print('launcher faces', sum(len(o.data.polygons) for o in col.objects), 'objects', len(col.objects))
