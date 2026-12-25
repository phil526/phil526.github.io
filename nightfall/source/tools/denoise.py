"""Cleans light maps with the path tracer's own denoiser, by taking a picture of each one:
python denoise.py IN.npy OUT.npy [IN OUT …]"""
import bpy, os, sys, tempfile
import numpy as np
argv = sys.argv[1:]; sc = bpy.context.scene; [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]
c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera = c; c.data.type = 'ORTHO'; c.data.ortho_scale = 2; c.location = (0, 0, 1); bpy.ops.mesh.primitive_plane_add(size=2); o = bpy.context.object
m = bpy.data.materials.new('m'); m.use_nodes = True; N = m.node_tree.nodes; N.clear(); t, e, q = N.new('ShaderNodeTexImage'), N.new('ShaderNodeEmission'), N.new('ShaderNodeOutputMaterial'); t.interpolation = 'Closest'; m.node_tree.links.new(t.outputs[0], e.inputs[0]); m.node_tree.links.new(e.outputs[0], q.inputs[0]); o.data.materials.append(m)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.use_adaptive_sampling = False; sc.cycles.use_denoising = True; sc.cycles.denoising_input_passes = 'RGB'; sc.cycles.pixel_filter_type = 'BOX'; sc.cycles.filter_width = .01; sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_depth = '32'
for a, b in zip(argv[::2], argv[1::2]):
    x = np.load(a).astype('f4'); h, w = x.shape[:2]; I = bpy.data.images.new('x', w, h, float_buffer=True); I.colorspace_settings.name = 'Non-Color'; I.pixels.foreach_set(np.concatenate([x[::-1], np.ones((h, w, 1), 'f4')], -1).ravel()); I.update(); t.image = I
    f = tempfile.mktemp('.exr'); sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100; sc.render.filepath = f; bpy.ops.render.render(write_still=True); R = bpy.data.images.load(f); y = np.zeros(w * h * 4, 'f'); R.pixels.foreach_get(y); y = y.reshape(h, w, 4)[::-1, :, :3]
    np.save(b, y.astype('f2')); os.remove(f); print(a, 'mean %.4f > %.4f, grain %.4f > %.4f' % (x.mean(), y.mean(), np.abs(np.diff(x, axis=1)).mean(), np.abs(np.diff(y, axis=1)).mean()), flush=True)
