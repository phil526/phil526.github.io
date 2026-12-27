# Builds Chapter 5's cargo plane (a generic four-engine high-wing turboprop freighter, VK-207) in Blender and
# exports tools/raw/plane/cargo_plane.glb. Run: ~/.bpyvenv/bin/python tools/make_plane.py
# Real metres. Blender Z up, nose towards +Y (glTF: nose towards -Z, which is how the map places it).
# Mesh names carry the material the game gives them: paint (UV'd for the livery canvas), glass, metal, black, prop.
import bpy, bmesh, math, os
from mathutils import Vector

OUT = os.path.join(os.path.dirname(__file__), 'raw', 'plane')
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
col = bpy.context.scene.collection

def obj(name, bm, smooth=True, mat=None):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth:
        for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); col.objects.link(o)
    m = bpy.data.materials.get(mat or name.split('_')[0]) or bpy.data.materials.new(mat or name.split('_')[0])
    me.materials.append(m)
    return o

def loft(rings, close_ends=True, uv=None):
    """rings: list of lists of Vector, same count each; joins them into a tube."""
    bm = bmesh.new(); vs = [[bm.verts.new(p) for p in r] for r in rings]; n = len(rings[0])
    uvl = bm.loops.layers.uv.new('UVMap')
    for i in range(len(rings) - 1):
        for j in range(n):
            a, b, c, d = vs[i][j], vs[i][(j + 1) % n], vs[i + 1][(j + 1) % n], vs[i + 1][j]
            f = bm.faces.new((a, b, c, d))
            if uv:
                for l, (ii, jj) in zip(f.loops, ((i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j))):
                    l[uvl].uv = uv(ii, jj)
    if close_ends:
        for r in (vs[0], vs[-1]):
            try: bm.faces.new(r if r is vs[-1] else list(reversed(r)))
            except ValueError: pass
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

# ------------------------------------------------------------------ fuselage: top and bottom lines along the length
# stations along Y (nose +15.3 ... tail -20); top line, bottom line, half width
def section(y):
    if y > 12:                      # the nose: rounds off, droops a little so the cockpit sits high
        k = (y - 12) / 3.3; e = math.sqrt(max(0, 1 - k ** 2.4))
        top = 6.6 - 1.7 * k ** 1.25; bot = 1.8 + 2.1 * k ** 1.7; hw = 2.4 * e
        return top, bot, hw
    if y > -11.5: return 6.6, 1.8, 2.4
    k = (-11.5 - y) / 8.5          # the tail: the underside sweeps up to the cargo door, the top drops a little
    top = 6.6 - .5 * k; bot = 1.8 + 3.9 * k ** 1.1; hw = 2.4 - 1.85 * k ** 1.2
    return top, bot, hw

ys = [15.3, 15.25, 15.15, 15.0, 14.8, 14.5, 14.1, 13.6, 13.0, 12.4, 12.0] + [12 - i * 1.5 for i in range(1, 16)] + [-11.5 - i * .85 for i in range(1, 11)]
ys = sorted(set(round(y, 3) for y in ys), reverse=True)
N = 40
def ring(y):
    top, bot, hw = section(y); zc = (top + bot) / 2; hz = (top - bot) / 2; hw = max(hw, .02)
    pts = []
    for j in range(N):
        a = j / N * 2 * math.pi       # 0 = top, going round to starboard (+X)
        s, c = math.sin(a), math.cos(a)
        # a squarer section than a circle at the floor (freighter belly), round at the crown
        sq = 1 + (.06 if c < 0 else 0) * abs(s)
        pts.append(Vector((hw * s * sq, y, zc + hz * c)))
    return pts
rings = [ring(y) for y in ys]
L = ys[0] - ys[-1]
fus = obj('paint_fuselage', loft(rings, uv=lambda i, j: (j / N, (ys[0] - ys[min(i, len(ys) - 1)]) / L)))

# ---------------------------------------------------------- cockpit glazing: panels standing just off the nose skin
def skin_point(y, a, off=.03):
    top, bot, hw = section(y); zc = (top + bot) / 2; hz = (top - bot) / 2
    s, c = math.sin(a), math.cos(a); n = Vector((s / max(hw, .1), 0, c / max(hz, .1))).normalized()
    return Vector((hw * s, y, zc + hz * c)) + n * off
bm = bmesh.new()
def panel(y0, y1, a0, a1, off=.035, ny=4, na=6):
    g = [[bm.verts.new(skin_point(y0 + (y1 - y0) * i / ny, a0 + (a1 - a0) * j / na, off)) for j in range(na + 1)] for i in range(ny + 1)]
    for i in range(ny):
        for j in range(na): bm.faces.new((g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]))
for a0, a1 in ((-1.05, -.62), (-.56, -.06), (.06, .56), (.62, 1.05)):           # four windscreen panes
    panel(13.75, 12.85, a0, a1)
for sd in (-1, 1):                                                               # two small side windows each side of the cockpit
    panel(13.25, 12.95, sd * 1.12, sd * 1.27, .035, 2, 2); panel(12.8, 12.5, sd * 1.12, sd * 1.27, .035, 2, 2)
for sd in (-1, 1):                                                               # small round-ish cabin windows down each side
    for y in (9.4, 5.2, -3.4, -8.2): panel(y + .2, y - .2, sd * 1.32, sd * 1.43, .02)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
obj('glass_cockpit', bm, smooth=False)
# the cargo bay: the ramp is down, so the underside of the tail is an open dark hole (a panel just inside the skin)
bm = bmesh.new()
yy = [-11.6 - i * .7 for i in range(10)]; aa = [math.pi - .95 + i * .19 for i in range(11)]
grid = [[bm.verts.new(skin_point(y, a, .025)) for a in aa] for y in yy]
for i in range(len(yy) - 1):
    for j in range(len(aa) - 1): bm.faces.new((grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
obj('black_bay', bm, smooth=False)
# the radome: a darker cap on the very nose
bm = loft([[skin_point(y, j / N * 2 * math.pi, .012) for j in range(N)] for y in (15.3, 15.25, 15.15, 15.0, 14.8, 14.6)])
obj('metal_radome', bm)

# ---------------------------------------------------------------- landing-gear sponsons: fairings low on each side
for sd in (-1, 1):
    rings = []
    for i in range(13):
        y = 4.2 - i * .7; k = math.sin(i / 12 * math.pi) ** .6
        rings.append([Vector((sd * (2.25 + .55 * k * math.cos(a)), y, 2.55 + .75 * k * math.sin(a))) for a in [j / 16 * 2 * math.pi for j in range(16)]])
    obj('paint_sponson' + ('L' if sd < 0 else 'R'), loft(rings, uv=lambda i, j: (.5, .9)))

# ------------------------------------------------------------------------------------------ wings: tapered airfoil
def airfoil(chord, t=.13, n=24):
    up, lo = [], []
    for i in range(n + 1):
        x = (1 - math.cos(i / n * math.pi)) / 2
        yt = 5 * t * (.2969 * math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4)
        cam = .025 * (2 * .4 * x - x * x) / .16 if x < .4 else .025 * ((1 - .8) + 2 * .4 * x - x * x) / .36
        up.append((x * chord, cam * chord + yt * chord)); lo.append((x * chord, cam * chord - yt * chord))
    return up + list(reversed(lo[1:-1]))
def wing(name, span_pts, uvk=(0, .95)):
    rings = []
    for (x, yle, z, chord, t) in span_pts:
        rings.append([Vector((x, yle - px, z + pz)) for px, pz in airfoil(chord, t)])
    obj(name, loft(rings, uv=lambda i, j: uvk))
for sd in (-1, 1):
    pts = []
    for i in range(9):
        k = i / 8; x = sd * (1.9 + k * 15.4); chord = 4.7 - 2.2 * k; yle = 3.3 - k * .9   # straight trailing edge, swept leading edge
        pts.append((x, yle, 6.25 - k * .1, chord, .15 - .04 * k))
    if sd < 0: pts.reverse()
    wing('paint_wing' + ('L' if sd < 0 else 'R'), pts)
# a fairing over the wing root on top of the fuselage
bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=10, radius=1)
for v in bm.verts: v.co = Vector((v.co.x * 2.1, v.co.y * 3.2 + 1.2, max(v.co.z, -.2) * .55 + 6.55))
obj('paint_wingroot', bm)

# ------------------------------------------------------------------------- engines: nacelles, exhausts, propellers
def lathe(name, prof, cx, cz, n=24, cap=True):
    rings = [[Vector((cx + r * math.sin(a), y, cz + r * math.cos(a))) for a in [j / n * 2 * math.pi for j in range(n)]] for y, r in prof]
    return obj(name, loft(rings, close_ends=cap, uv=lambda i, j: (.5, .97)))
for sd in (-1, 1):
    for k, x in enumerate((6.5, 11.5)):
        ex = sd * x; tag = ('L' if sd < 0 else 'R') + str(k)
        lathe('paint_nacelle' + tag, [(3.62, .05), (3.6, .36), (3.4, .52), (2.8, .7), (1.6, .8), (0, .8), (-1.6, .74), (-3.2, .52), (-4.4, .26)], ex, 5.0)
        lathe('black_intake' + tag, [(3.66, .32), (3.62, .34), (3.55, .27)], ex, 5.0)
        # the exhaust stub on the outboard side, and the pylon up into the wing
        lathe('black_exhaust' + tag, [(-1.4, .22), (-2.4, .26), (-2.5, .2)], ex + sd * .78, 5.2, 12)
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts: v.co = Vector((ex + v.co.x * .5, 0 + v.co.y * 4.8, 5.75 + v.co.z * .7))
        obj('paint_pylon' + tag, bm, smooth=False)
        # spinner and four broad, twisted blades
        lathe('metal_spinner' + tag, [(5.0, .02), (4.85, .14), (4.55, .27), (4.1, .34), (3.7, .35)], ex, 5.0)
        bm = bmesh.new()
        for b in range(4):
            ang = b * math.pi / 2 + .35 + k
            sec = []
            for i in range(9):
                r = .32 + i / 8 * 2.05; ch = .38 - .16 * (i / 8) ** 1.3 if i < 8 else .12; tw = .9 - .7 * i / 8
                th = ch * .12
                pts = [(-ch * .35, 0), (-ch * .1, th), (ch * .65, th * .4), (ch * .65, -th * .2), (-ch * .1, -th * .6)]
                ring = []
                for u, w_ in pts:
                    # blade section in its own plane (u along chord, w thickness), twisted, then swung round the hub
                    cu, cw = u * math.cos(tw) - w_ * math.sin(tw), u * math.sin(tw) + w_ * math.cos(tw)
                    rx = -cu; ry = cw
                    p = Vector((math.cos(ang) * rx - math.sin(ang) * r, 4.1 + ry, math.sin(ang) * rx + math.cos(ang) * r))
                    ring.append(bm.verts.new(Vector((ex + p.x, p.y, 5.0 + p.z))))
                sec.append(ring)
            for i in range(len(sec) - 1):
                for j in range(5): bm.faces.new((sec[i][j], sec[i][(j + 1) % 5], sec[i + 1][(j + 1) % 5], sec[i + 1][j]))
            bm.faces.new(list(reversed(sec[-1])))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        obj('prop_blades' + tag, bm)

# ------------------------------------------------------------------------------------------------- the tail
fin = []
for i in range(7):
    k = i / 6; z = 6.0 + k * 5.6; chord = 6.4 - 3.4 * k; yle = -14.6 - k * 3.9
    fin.append((z, yle, chord, .11))
rings = [[Vector((pz * .9, yle - px, z)) for px, pz in airfoil(chord, t)] for z, yle, chord, t in fin]
obj('paint_fin', loft(rings, uv=lambda i, j: (0, .93)))
for sd in (-1, 1):
    pts = []
    for i in range(6):
        k = i / 5; x = sd * (.6 + k * 5.6); chord = 3.9 - 1.9 * k; yle = -16.6 - k * 1.3
        pts.append((x, yle, 5.95, chord, .1))
    if sd < 0: pts.reverse()
    wing('paint_stab' + ('L' if sd < 0 else 'R'), pts, (0, .93))
# a dorsal fillet running up into the fin
bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=8, radius=1)
for v in bm.verts: v.co = Vector((v.co.x * .35, v.co.y * 4 - 12.5, max(v.co.z, 0) * .6 + 6.35))
obj('paint_fillet', bm)

bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'cargo_plane.glb'), export_format='GLB', export_apply=True, export_materials='PLACEHOLDER', export_yup=True)
tris = sum(len(o.data.polygons) for o in col.objects)
print('plane faces', tris, 'objects', len(col.objects))
