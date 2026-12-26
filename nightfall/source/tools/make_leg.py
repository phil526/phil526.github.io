# The hunter's right leg for the kick, seen from his own eyes: work trousers, an armoured knee and
# shin with a light line down the blade, and a heavy strapped boot. Three stiff pieces, each with
# its joint at the origin, pointing down -z with the front of the leg up (+y) and the toes up.
# Uses the materials, solid helpers and baking of make_viewmodel.py.
# Run: /tmp/bvenv/bin/python tools/make_leg.py --size 1024 [--look] [--bake], then tools/pack_leg.sh
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_viewmodel as vm
from make_viewmodel import V, add, bevel, rod, tube, cube, cut, lerp, smooth, bmesh, bpy, Matrix, SC
from mathutils import noise
THIGH, SHIN, SOLE = .43, .42, .092
TAU = 2 * math.pi

def limb(wide, front, back, length, z0=0.0):
    """a tapering limb along -z. a = 0 at the front (+y), growing towards +x"""
    def pt(t, a, off=0.0):
        ca, sa = math.cos(a), math.sin(a); x = lerp(wide, t); y = lerp(front, t) if ca > 0 else lerp(back, t); n = 2.3
        r = (abs(ca / y) ** n + abs(sa / x) ** n) ** (-1 / n) + off; return V((sa * r, ca * r, z0 - t * length))
    return pt
def skin(part, pt, mat, t0, t1, rough, nt=60, na=72):
    """a sleeve round the limb. rough(t, a) lifts the surface"""
    bm = bmesh.new(); rows = [[bm.verts.new(pt(t0 + (t1 - t0) * i / nt, TAU * j / na, rough(t0 + (t1 - t0) * i / nt, TAU * j / na))) for j in range(na)] for i in range(nt + 1)]
    for i in range(nt):
        for j in range(na): bm.faces.new((rows[i][j], rows[i + 1][j], rows[i + 1][(j + 1) % na], rows[i][(j + 1) % na]))
    for r in (rows[0], rows[-1]): bm.faces.new(r)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return add(part, bm, mat, True)
def plate(part, pt, t0, t1, a0, a1, off=.004, thick=.006, mat='armour', s0=0., s1=0., ridge=0., dish=None, nt=10, na=12, swell=0.):
    """a shell over a patch of the limb. s0, s1: slanted ends. dish: (u0, u1, v0, v1, depth) recess"""
    bm = bmesh.new(); top, bot = [], []
    for i in range(nt + 1):
        r1, r2 = [], []
        for j in range(na + 1):
            v, u = j / na, i / nt; a = a0 + (a1 - a0) * v; t = (t0 + s0 * abs(v - .5) * 2) * (1 - u) + (t1 + s1 * abs(v - .5) * 2) * u
            o = off + ridge * math.exp(-((v - .5) / .17) ** 2) + swell * math.sin(math.pi * u)
            if dish and dish[0] < u < dish[1] and dish[2] < v < dish[3]: o -= dish[4]
            r1.append(bm.verts.new(pt(t, a, o))); r2.append(bm.verts.new(pt(t, a, off - thick)))
        top.append(r1); bot.append(r2)
    for i in range(nt):
        for j in range(na): bm.faces.new((top[i][j], top[i][j + 1], top[i + 1][j + 1], top[i + 1][j])); bm.faces.new((bot[i][j], bot[i + 1][j], bot[i + 1][j + 1], bot[i][j + 1]))
        for j in (0, na): bm.faces.new((top[i][j], top[i + 1][j], bot[i + 1][j], bot[i][j]))
    for j in range(na):
        for i in (0, nt): bm.faces.new((top[i][j], bot[i][j], bot[i][j + 1], top[i][j + 1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = add(part, bm, mat, True); o.modifiers.new('w', 'EDGE_SPLIT').split_angle = math.radians(36); return o
def bolt(part, c, n, r=.0052):
    o = add(part, rod(c, c + n * .0034, r, r * .86, 16), 'edge'); cut(o, rod(c + n * .0012, c + n * .007, r * .5, None, 6))
def strap(part, pt, t, w, mat='cloth', off=.004, buckle=.55):
    plate(part, pt, t - w / 2, t + w / 2, 0, TAU, off=off, thick=.006, mat=mat, nt=2, na=56)
    c = pt(t, buckle, off + .001); n = V((math.sin(buckle), math.cos(buckle), 0)); x = V((n.y, -n.x, 0)); M = Matrix((x, V((0, 0, -1)), n)).transposed().to_4x4(); M.translation = c
    bm = cube(0, 0, .002, .034, .026, .006); bm.transform(M); o = add(part, bm, 'armour2', mods=[bevel(.0014)]); bm = cube(0, 0, .003, .020, .013, .02); bm.transform(M); cut(o, bm)
    bm = cube(0, 0, .0046, .004, .024, .004); bm.transform(M); add(part, bm, 'edge')

def thigh():
    p = limb([(0, .098), (.4, .092), (.75, .076), (1, .068)], [(0, .092), (.4, .088), (.8, .070), (1, .064)], [(0, .100), (.4, .088), (.8, .066), (1, .060)], THIGH)
    def folds(t, a):
        n = noise.noise(V((math.sin(a) * 1.4, math.cos(a) * 1.4, t * 7))) * .010; near = smooth(.55, 1, t)
        drag = math.sin(t * 62 + 2.2 * math.sin(a + .6) + noise.noise(V((math.sin(a) * 2, math.cos(a) * 2, t * 4 + 5))) * 3)
        return n + (.0025 + .0060 * near) * (1 - abs(drag)) ** 1.6 * 1.2 + .0016 * noise.noise(V((math.sin(a) * 5, math.cos(a) * 5, t * 30)))
    skin('thigh', p, 'cloth', 0, 1.0, folds, 120, 96)
    # a sewn seam down the outside, two straps, a flat case and a spare cell on the front of the thigh
    add('thigh', tube([p(t, 1.45, .009) for t in (0, .2, .4, .6, .8, .95)], .0032), 'seam', True)
    strap('thigh', p, .40, .075, off=.0125, buckle=.75); strap('thigh', p, .68, .07, off=.0125, buckle=.75)
    plate('thigh', p, .36, .74, -.62, .42, off=.026, thick=.016, mat='armour2', s0=.02, s1=-.03, dish=(.18, .82, .2, .8, .0030), nt=14, na=14)
    plate('thigh', p, .45, .65, -.36, .16, off=.0285, thick=.004, mat='armour', nt=4, na=8)
    plate('thigh', p, .535, .56, -.30, .10, off=.0300, thick=.002, mat='cyan', nt=1, na=8)
    for t, a in ((.385, -.52), (.385, .32), (.71, -.52), (.71, .32)): bolt('thigh', p(t, a, .0255), V((math.sin(a), math.cos(a), 0)))
def shin():
    # calf belly behind, flat blade in front; a boot shaft below
    p = limb([(0, .066), (.18, .064), (.38, .066), (.62, .056), (.85, .047), (1, .046)], [(0, .062), (.2, .056), (.6, .050), (1, .047)], [(0, .060), (.2, .072), (.38, .080), (.65, .062), (.88, .046), (1, .048)], SHIN)
    # the ball of the knee, under the cloth, hides where the two pieces meet
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=1); bm.transform(Matrix.Diagonal((.0665, .063, .064, 1)))
    for v in bm.verts: v.co *= 1 + .05 * noise.noise(v.co * 40) + .03 * (1 - abs(math.sin(v.co.z * 130)))
    add('shin', bm, 'cloth', True)
    skin('shin', p, 'cloth', 0, .55, lambda t, a: .004 * noise.noise(V((math.sin(a) * 2, math.cos(a) * 2, t * 14))) + .0045 * (1 - abs(math.sin(t * 60 + math.sin(a) * 1.5))) ** 2, 60, 72)
    # boot shaft: leather with a padded collar and laces hidden under the guard
    skin('shin', p, 'glove', .44, 1.02, lambda t, a: .0075 + .004 * math.exp(-((t - .47) / .022) ** 2) + .0012 * noise.noise(V((math.sin(a) * 4, math.cos(a) * 4, t * 18))) + .0022 * smooth(.8, 1, t) * math.sin(t * 95 + math.cos(a)), 70, 72)
    for t in (.455, .50): plate('shin', p, t, t + .012, 0, TAU, off=.0105, thick=.004, mat='seam', nt=1, na=52)
    # shin guard: one long blade with a ridge and a recessed light, flanks, calf shell
    plate('shin', p, .20, .90, -.74, .74, off=.0150, thick=.0085, mat='armour', s0=.05, s1=-.07, ridge=.0085, dish=(.16, .80, .452, .548, .0050), nt=26, na=24)
    plate('shin', p, .30, .83, -.055, .055, off=.0192, thick=.002, mat='cyan', nt=16, na=2)
    plate('shin', p, .235, .30, -.52, .52, off=.0215, thick=.006, mat='armour2', s0=.03, s1=.03, ridge=.006, nt=4, na=16)
    for s in (-1, 1):
        q = lambda a, b: (a, b) if s > 0 else (-b, -a)
        plate('shin', p, .25, .62, *q(.84, 1.62), off=.0125, thick=.007, mat='armour2', dish=(.2, .8, .25, .75, .0022), nt=14, na=12)
        plate('shin', p, .66, .86, *q(.84, 1.55), off=.0135, thick=.007, mat='armour2', nt=6, na=8)
        for k in range(4): plate('shin', p, .36 + k * .045, .378 + k * .045, *q(1.06, 1.40), off=.0125, thick=.003, mat='dark', nt=1, na=5)
        a = 1.95 * s; add('shin', rod(p(.60, a, .012), p(.80, a, .014), .0085, None, 18), 'armour2', True); add('shin', rod(p(.78, a, .014), p(1.0, a * .92, .020), .0050, None, 16), 'edge', True)
        for t in (.60, .69, .795): add('shin', rod(p(t, a, .012), p(t + .014, a, .012), .0102, None, 18), 'edge')
        for t, b in ((.27, .62), (.55, .60), (.84, .50)): b *= s; bolt('shin', p(t, b, .0150), V((math.sin(b), math.cos(b), 0)))
    plate('shin', p, .20, .52, 2.35, TAU - 2.35, off=.010, thick=.007, mat='armour2', ridge=.004, nt=12, na=14)
    for t in (.40, .72): strap('shin', p, t, .055, off=.0085, buckle=1.78)
    # knee: a domed cap in three laps, a pivot either side
    k = limb([(0, .070), (1, .070)], [(0, .066), (1, .066)], [(0, .06), (1, .06)], .17, .085)
    plate('shin', k, .22, .80, -.86, .86, off=.0150, thick=.009, mat='armour', s0=.10, s1=-.10, swell=.0150, ridge=.004, dish=(.36, .64, .36, .64, .0026), nt=18, na=20)
    plate('shin', k, .02, .30, -.66, .66, off=.0085, thick=.007, mat='armour2', s0=.09, swell=.005, nt=8, na=16); plate('shin', k, .76, 1.02, -.66, .66, off=.0120, thick=.007, mat='armour2', s1=-.08, swell=.004, nt=8, na=16)
    plate('shin', k, .47, .53, -.15, .15, off=.0330, thick=.0025, mat='cyan', nt=1, na=6)
    for s in (-1, 1):
        for r, x, m in ((.026, .082, 'armour2'), (.019, .086, 'edge'), (.013, .089, 'armour'), (.005, .0905, 'cyan')): add('shin', rod((s * .050, 0, 0), (s * x, 0, 0), r, r * .95, 30), m)
def foot():
    # the boot, lofted from heel to toe. s runs along the foot (+y), h up it (+z), sole at -SOLE
    HALF = [(-.075, .024), (-.060, .034), (-.02, .039), (.05, .041), (.11, .049), (.155, .048), (.185, .036), (.200, .018)]; TOP = [(-.075, .070), (-.05, .108), (.0, .112), (.045, .096), (.09, .070), (.14, .056), (.18, .046), (.200, .028)]
    def ring(s, off=0.0, n=40, lo=.012, grow=0.0):
        w, h = lerp(HALF, s) + off, lerp(TOP, s) + off; out = []
        for j in range(n):
            a = TAU * j / n; ca, sa = math.cos(a), math.sin(a); q = 3.4 if ca < 0 else 2.2; r = (abs(ca) ** q + abs(sa) ** q) ** (-1 / q)
            out.append(V((sa * r * w + .004 * smooth(.02, .16, s), s, -SOLE + lo + (h - lo) * (.42 + ca * r * (.58 if ca > 0 else .42)))))
        return out
    def loft(rings, mat, close=True, part='foot'):
        bm = bmesh.new(); R = [[bm.verts.new(v) for v in r] for r in rings]; n = len(R[0])
        for a, b in zip(R, R[1:]):
            for j in range(n if close else n - 1): bm.faces.new((a[j], b[j], b[(j + 1) % n], a[(j + 1) % n]))
        if close: bm.faces.new(R[0]); bm.faces.new(R[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return add(part, bm, mat, True)
    def ease(i, n): return -.075 + .275 * (.5 - .5 * math.cos(math.pi * i / n))
    rs = []
    for i in range(49):
        s = ease(i, 48); r = ring(s, 0, 56)
        for v in r: crease = smooth(.03, .10, s) * (1 - smooth(.12, .15, s)); v.z += .0024 * crease * math.sin(s * 210) * smooth(-.05, .0, v.z + .03) + .0014 * noise.noise(v * 38)
        rs.append(r)
    loft(rs, 'glove')
    # sole: rubber welt, thick sole and lugs
    def outline(s, g): w = lerp(HALF, s) + g; return w
    for z0, z1, g, m in ((-.010, .014, .0075, 'rubber'), (.014, .0195, .0050, 'seam')):
        bm = bmesh.new(); N = 40; up, lo = [], []
        side = [(1, -.079 + .285 * (.5 - .5 * math.cos(math.pi * i / N))) for i in range(N + 1)]; side += [(-1, s) for _, s in reversed(side)]
        for sg, s in side: x = sg * outline(min(.2, max(-.075, s)), g) + .004 * smooth(.02, .16, s); toe = .012 * smooth(.13, .21, s); up.append(bm.verts.new((x, s, -SOLE + z1 + toe))); lo.append(bm.verts.new((x, s, -SOLE + z0 + toe)))
        bm.faces.new(up); bm.faces.new(lo)
        for i in range(len(up)): bm.faces.new((up[i], up[(i + 1) % len(up)], lo[(i + 1) % len(up)], lo[i]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add('foot', bm, m, mods=[bevel(.0022, 2, 40)])
    for i in range(9):
        s = -.062 + i * .030
        if i == 3: continue
        for sg in (-1, 1): w = outline(s, .004); add('foot', cube(sg * w * .56 + .003, s, -SOLE - .013 + .012 * smooth(.13, .21, s), w * .80, .018, .012, (0, 0, sg * .35)), 'rubber', mods=[bevel(.002)])
    # armour: toe cap, instep laps, heel cup, side rails
    def shell(s0, s1, off, j0, j1, mat, n=10, edge=.006, cutoff=56):
        A = [ring(s0 + (s1 - s0) * i / n, off, cutoff)[j0:] + ring(s0 + (s1 - s0) * i / n, off, cutoff)[:j1] if j0 > j1 else ring(s0 + (s1 - s0) * i / n, off, cutoff)[j0:j1] for i in range(n + 1)]
        B = [ring(s0 + (s1 - s0) * i / n, off - edge, cutoff)[j0:] + ring(s0 + (s1 - s0) * i / n, off - edge, cutoff)[:j1] if j0 > j1 else ring(s0 + (s1 - s0) * i / n, off - edge, cutoff)[j0:j1] for i in range(n + 1)]
        bm = bmesh.new(); a = [[bm.verts.new(v) for v in r] for r in A]; b = [[bm.verts.new(v) for v in r] for r in B]; m = len(a[0])
        for i in range(n):
            for j in range(m - 1): bm.faces.new((a[i][j], a[i + 1][j], a[i + 1][j + 1], a[i][j + 1])); bm.faces.new((b[i][j], b[i][j + 1], b[i + 1][j + 1], b[i + 1][j]))
            for j in (0, m - 1): bm.faces.new((a[i][j], b[i][j], b[i + 1][j], a[i + 1][j]))
        for j in range(m - 1):
            for i in (0, n): bm.faces.new((a[i][j], a[i][j + 1], b[i][j + 1], b[i][j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = add('foot', bm, mat, True); o.modifiers.new('w', 'EDGE_SPLIT').split_angle = math.radians(36); return o
    shell(.128, .1995, .0060, 38, 19, 'armour', 14); shell(.120, .134, .0085, 40, 17, 'armour2', 3)
    for k in range(3): shell(.030 + k * .030, .056 + k * .030, .0075 + .0012 * (k % 2), 46, 11, 'armour' if k != 1 else 'armour2', 6)
    shell(.071, .076, .0098, 52, 5, 'cyan', 1, .002)
    shell(-.0745, -.030, .0050, 0, 56, 'armour2', 8)
    for sg in (-1, 1):
        add('foot', tube([V((sg * (lerp(HALF, s) + .006) + .004 * smooth(.02, .16, s), s, -SOLE + .030)) for s in (-.03, .0, .04, .08, .125)], .0045), 'edge', True)
        for r, x, m in ((.021, .053, 'armour2'), (.014, .057, 'edge'), (.004, .0585, 'cyan')): add('foot', rod((sg * .034, 0, -.012), (sg * x, 0, -.012), r, r * .95, 28), m)
def look():
    """the leg as it stands at the end of the kick, from the eye, and from the side"""
    SC.render.engine = 'CYCLES'; SC.cycles.samples = 12; SC.cycles.use_denoising = True; SC.render.resolution_x, SC.render.resolution_y = 900, 620
    w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .42, .5, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .6
    for o in bpy.data.objects:
        n = o.name.split('_')[0]
        if n == 'shin': o.location.z = -THIGH
        if n == 'foot': o.location.z = -THIGH - SHIN
    for loc, e, c in (((-1.2, 1.6, .2), 30, (1, .95, .9)), ((1.4, 1.1, -1.2), 40, (.5, .9, 1)), ((-1.0, .2, -1.6), 20, (1, .4, .7))):
        l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = .8; l.data.color = c; SC.collection.objects.link(l); l.location = loc; l.rotation_euler = (V((0, 0, -.6)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); SC.collection.objects.link(cam); SC.camera = cam; cam.data.clip_start = .01; SC.view_settings.view_transform = 'Standard'
    for n, p, t, fov in (('eye', (-.15, .52, .05), (0, .05, -.75), 62), ('side', (1.25, .35, -.55), (0, 0, -.5), 50), ('front', (-.55, .55, -1.25), (0, .04, -.6), 48)):
        cam.location = p; f = (V(p) - V(t)).normalized(); r = V((0, 1, 0)).cross(f).normalized(); cam.matrix_world = Matrix.Translation(p) @ Matrix((r, f.cross(r), f)).transposed().to_4x4()
        cam.data.angle = math.radians(fov); SC.render.filepath = f'/tmp/nf/leg_{n}.png'; bpy.ops.render.render(write_still=True)
if __name__ == '__main__':
    thigh(); shin(); foot(); obs = vm.finish(); vm.RAW = os.path.join(vm.HERE, 'raw', 'leg'); os.makedirs(vm.RAW, exist_ok=True)
    for o in obs: print(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons), flush=True)
    if '--look' in sys.argv: look()
    if '--bake' in sys.argv:
        solid = [o for o in obs if '_' not in o.name]
        # the cloth is modelled finely for its folds; the game gets a lighter one
        vm.bake('leg', solid); vm.ATLAS = dict(leg=tuple(o.name for o in solid)); sys.argv.append('--leg'); vm.export(obs); os.replace(f'{vm.RAW}/viewmodel.glb', f'{vm.RAW}/leg.glb')
