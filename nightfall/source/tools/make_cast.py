"""The hooded go-between who calls the hunter in the opening scene, built with the
parts in make_people.py. (The hunter himself comes from make_hero.py.)

/tmp/bvenv/bin/python tools/make_cast.py                 -> tools/raw/troops/cast.glb
/tmp/bvenv/bin/python tools/make_cast.py --render NAME CLIP FRAMES   -> /tmp/nft/*.png
then: gltfpack -i tools/raw/troops/cast.glb -o models/cast.glb -cc -kn -km -af 15 -at 12 -ar 10
"""
import sys, os, textwrap
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import make_troops as mt, make_people as mp
from make_troops import cyl
from make_people import Vector, hexcol
import bpy, bmesh

SK = mp.SK
BROKER = dict(gender='male', race={'caucasian': 1.0}, weight='min', height='max', hw=0.6, budget=9000,
    cols=dict(skin=0x020202, hair=0x020202, top=0x888888, legs=0x888888, shoes=0x888888, outer=0x888888, skirt=0x888888),
    look=dict(outer='coat', skirt='coat', hair='buzz'), gear=('collar_up',), style=dict())

mp.reset(); rigs = []
want = sys.argv[sys.argv.index('--render') + 1].split(',') if '--render' in sys.argv else ['broker']
if 'broker' in want:
    # A deep hood that leaves only a black opening where the face should be.
    old_gear = mp.gear
    def hooded(p):
        old_gear(p); hy = p.cube('joint-head').y + 0.01; col = hexcol(BROKER['cols']['outer'])
        def hood(b):
            bmesh.ops.create_uvsphere(b, u_segments=64, v_segments=48, radius=0.158)
            bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < -0.135 or (v.co.y < -0.085 and -0.135 < v.co.z < 0.075 + 0.02 * (1 - abs(v.co.x) / 0.1) and abs(v.co.x) < 0.082)], context='VERTS')
            for v in b.verts:
                if v.co.y < 0: v.co.y *= 1.16
                if v.co.z > 0.1: v.co.y += 0.012
        p.piece(hood, col, (0, hy - 0.004, p.M.z + 0.012), (0.93, 1.0, 1.12))
        p.piece(cyl(24, 0.19, 0.12, 0.12, False), col, (0, p.cube('joint-neck').y + 0.012, p.M.z - 0.17), (1.0, 0.86, 1), bone='neck_01')
    mp.gear = hooded
    arm, ob, p = mp.build('broker', BROKER)
    # Eyes and teeth go black too, so nothing shows inside the hood.
    middle = Vector((0, p.cube('joint-head').y + 0.006, p.M.z + 0.012)); paint = ob.data.color_attributes[0]
    def inside(c): d = c - middle; return (d.x / 0.137) ** 2 + (d.y / (0.17 if d.y < 0 else 0.146)) ** 2 + (d.z / 0.165) ** 2 < 0.97
    dark = [inside(ob.matrix_world @ v.co) for v in ob.data.vertices]
    for i, at in enumerate(paint.data):
        if dark[i if paint.domain == 'POINT' else ob.data.loops[i].vertex_index]: at.color = (0, 0, 0, 1)
    palms = {sd: mp.rest_palm(arm, sd) for sd in ('l', 'r')}
    mp.USE = {'idle', 'talk', 'listen'}; mp.clips(arm, {}, palms); mp.USE = None; rigs.append(arm)
# Material, render and export are the same as for the troops.
tail = open(os.path.join(HERE, 'make_troops.py')).read().split("if __name__ == '__main__':", 1)[1]
tail = textwrap.dedent('    ' + tail[tail.index("mt = bpy.data"):]).replace('troop_%s', 'cast_%s').replace("export_vertex_color='NONE'", "export_vertex_color='ACTIVE'")
scope = dict(vars(mt)); scope['rigs'] = rigs; scope['only'] = ['cast']
exec(compile(tail, 'make_troops export', 'exec'), scope)
