# Run with Blender as a Python module: python racers.py -- <output folder>, then gzip -9 racers.bin to racers.bin.gz.
# Builds the two racers for Mini Hedge Fund's race in Blender and writes them as a small binary
# (positions, normals, indices per part) plus a JSON manifest that race.js reads.
import bpy, bmesh, json, math, struct, sys
from mathutils import Vector

out_dir = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)

def finish(o, name, mat, smooth=True, sub=0, bevel=0.0, seg=3):
    o.name = name; o.data.name = name
    if bevel: m = o.modifiers.new("b", "BEVEL"); m.width = bevel; m.segments = seg; m.limit_method = "ANGLE"
    if sub: m = o.modifiers.new("s", "SUBSURF"); m.levels = sub; m.render_levels = sub
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    o["mat"] = mat
    return o

def sphere(name, mat, loc, scale, seg=24, ring=14, sub=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=1, location=loc)
    o = bpy.context.object; o.scale = scale; return finish(o, name, mat, sub=sub)
def cube(name, mat, loc, scale, bevel=0.05, seg=4):
    bpy.ops.mesh.primitive_cube_add(size=2, location=loc); o = bpy.context.object; o.scale = scale
    bpy.ops.object.transform_apply(scale=True); return finish(o, name, mat, bevel=bevel, seg=seg)
def cyl(name, mat, loc, r, depth, rot=(0, 0, 0), verts=32, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot)
    o = bpy.context.object; return finish(o, name, mat, smooth=True, bevel=bevel, seg=3)
def capsule(name, mat, a, b, r):
    a, b = Vector(a), Vector(b); d = b - a; mid = (a + b) / 2
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=r, location=mid)
    o = bpy.context.object; o.scale = (1, 1, (d.length / 2 + r) / r)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return finish(o, name, mat)
def torus(name, mat, loc, R, r, rot=(0, 0, 0), arc=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=48, minor_segments=12, location=loc, rotation=rot)
    return finish(bpy.context.object, name, mat)

groups = {}
def group(gname, objs, pivot=(0, 0, 0)):
    groups[gname] = {"objs": objs, "pivot": pivot}

# ---------------- the robot: facing +x, feet at z = 0 ----------------
R = []
R.append(sphere("body", "gold", (0, 0, 0.46), (0.27, 0.25, 0.3), sub=1))
R.append(sphere("belly", "glass", (0.2, 0, 0.44), (0.09, 0.17, 0.15)))
# an arrow head on the trend line
bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=0.035, depth=0.07, location=(0.275, 0.125, 0.545), rotation=(-0.75, 0, 0)); R.append(finish(bpy.context.object, "arrow", "glow"))
# an up-trend mark on the chest
bpy.ops.curve.primitive_bezier_curve_add(location=(0, 0, 0))
c = bpy.context.object; sp = c.data.splines[0]; sp.bezier_points.add(1)
pts = [(0.27, -0.11, 0.36), (0.287, -0.04, 0.43), (0.29, 0.0, 0.40), (0.284, 0.06, 0.47), (0.272, 0.11, 0.52)]
sp.bezier_points.add(len(pts) - 2)
for p, co in zip(sp.bezier_points, pts): p.co = co; p.handle_left_type = p.handle_right_type = "VECTOR"
c.data.bevel_depth = 0.016; c.data.bevel_resolution = 3
bpy.ops.object.convert(target="MESH"); R.append(finish(bpy.context.object, "trend", "glow"))
R.append(cube("head", "shell", (0, 0, 0.96), (0.21, 0.24, 0.18), bevel=0.09, seg=5))
R.append(cube("visor", "glass", (0.15, 0, 0.97), (0.08, 0.19, 0.1), bevel=0.06, seg=4))
eyes = [sphere(f"eye{i}", "eye", (0.225, s * 0.075, 0.985), (0.02, 0.028, 0.04)) for i, s in enumerate((-1, 1))]
R += eyes
R.append(cyl("neck", "dark", (0, 0, 0.77), 0.08, 0.06))
R.append(cyl("stalk", "dark", (-0.02, 0, 1.2), 0.012, 0.14))
R.append(sphere("tip", "glow", (-0.02, 0, 1.29), (0.035, 0.035, 0.035)))
for s in (-1, 1): R.append(sphere(f"ear{s}", "gold", (0, s * 0.245, 0.96), (0.05, 0.03, 0.06)))
armL = [capsule("armL", "gold", (0, 0.27, 0.6), (0.02, 0.33, 0.36), 0.05), sphere("handL", "shell", (0.03, 0.34, 0.31), (0.055, 0.055, 0.055))]
armR = [capsule("armR", "gold", (0, -0.27, 0.6), (0.02, -0.33, 0.36), 0.05), sphere("handR", "shell", (0.03, -0.34, 0.31), (0.055, 0.055, 0.055))]
legL = [capsule("legL", "dark", (0, 0.1, 0.22), (0, 0.11, 0.07), 0.055), cube("footL", "shell", (0.04, 0.11, 0.035), (0.09, 0.055, 0.035), bevel=0.03)]
legR = [capsule("legR", "dark", (0, -0.1, 0.22), (0, -0.11, 0.07), 0.055), cube("footR", "shell", (0.04, -0.11, 0.035), (0.09, 0.055, 0.035), bevel=0.03)]
group("robot.core", R); group("robot.armL", armL, (0, 0.27, 0.6)); group("robot.armR", armR, (0, -0.27, 0.6))
group("robot.legL", legL, (0, 0.1, 0.24)); group("robot.legR", legR, (0, -0.1, 0.24))
group("robot.eyes", [], (0.225, 0, 0.985))

# ---------------- the coin: a standing coin with a face, facing +x ----------------
C = []
C.append(cyl("coin", "blue", (0, 0, 0.62), 0.42, 0.16, rot=(0, math.pi / 2, 0), verts=64, bevel=0.03))
C.append(torus("rimF", "silver", (0.08, 0, 0.62), 0.385, 0.028, rot=(0, math.pi / 2, 0)))
C.append(torus("rimB", "silver", (-0.08, 0, 0.62), 0.385, 0.028, rot=(0, math.pi / 2, 0)))
# a clean rim: a rounded outer band and a fine inner ring on each face
C.append(torus("band", "silver", (0, 0, 0.62), 0.425, 0.05, rot=(0, math.pi / 2, 0)))
for xf in (0.083, -0.083): C.append(torus(f"ring{xf}", "silver", (xf, 0, 0.62), 0.33, 0.01, rot=(0, math.pi / 2, 0)))
# a $ on the back, which faces the camera during the race
bpy.ops.object.text_add(location=(-0.09, 0, 0.62), rotation=(math.pi / 2, 0, -math.pi / 2))
t = bpy.context.object; t.data.body = "$"; t.data.align_x = "CENTER"; t.data.align_y = "CENTER"; t.data.size = 0.5; t.data.extrude = 0.012
bpy.ops.object.convert(target="MESH"); C.append(finish(bpy.context.object, "dollar", "silver", smooth=False))
cface = []
for i, s in enumerate((-1, 1)):
    cface.append(sphere(f"cwhite{i}", "shell", (0.085, s * 0.11, 0.72), (0.02, 0.075, 0.09)))
    cface.append(sphere(f"cpupil{i}", "dark", (0.1, s * 0.1, 0.71), (0.012, 0.035, 0.045)))
mouth = torus("mouth", "dark", (0.085, 0, 0.56), 0.09, 0.014, rot=(0, math.pi / 2, 0))
# keep only the lower half of the ring as a smile
bm = bmesh.new(); bm.from_mesh(mouth.data)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > -0.01 and abs(v.co.x) < 1] if False else [v for v in bm.verts if (mouth.matrix_world @ v.co).z > 0.56], context="VERTS")
bm.to_mesh(mouth.data); bm.free(); cface.append(mouth)
C += cface
carmL = [capsule("carmL", "navy", (0, 0.4, 0.66), (0.03, 0.52, 0.42), 0.04), sphere("chandL", "shell", (0.04, 0.53, 0.38), (0.05, 0.05, 0.05))]
carmR = [capsule("carmR", "navy", (0, -0.4, 0.66), (0.03, -0.52, 0.42), 0.04), sphere("chandR", "shell", (0.04, -0.53, 0.38), (0.05, 0.05, 0.05))]
clegL = [capsule("clegL", "navy", (0, 0.12, 0.22), (0, 0.13, 0.07), 0.045), cube("cfootL", "shell", (0.04, 0.13, 0.035), (0.085, 0.05, 0.035), bevel=0.03)]
clegR = [capsule("clegR", "navy", (0, -0.12, 0.22), (0, -0.13, 0.07), 0.045), cube("cfootR", "shell", (0.04, -0.13, 0.035), (0.085, 0.05, 0.035), bevel=0.03)]
group("coin.core", C); group("coin.armL", carmL, (0, 0.4, 0.66)); group("coin.armR", carmR, (0, -0.4, 0.66))
group("coin.legL", clegL, (0, 0.12, 0.24)); group("coin.legR", clegR, (0, -0.12, 0.24))

# ---------------- write it out ----------------
dg = bpy.context.evaluated_depsgraph_get()
blob = bytearray(); manifest = {"scale": 1 / 8192, "groups": {}}
def conv(v): return (v[0], v[2], -v[1])  # Blender z-up to three y-up
for gname, g in groups.items():
    px, py, pz = conv(g["pivot"]); manifest["groups"][gname] = {"pivot": [px, py, pz], "parts": []}
    for o in g["objs"]:
        ev = o.evaluated_get(dg); me = ev.to_mesh(); me.calc_loop_triangles()
        mw = o.matrix_world; nm = mw.to_3x3().inverted().transposed()
        verts, idx, seen = [], [], {}
        for tri in me.loop_triangles:
            for li, vi in zip(tri.loops, tri.vertices):
                co = mw @ me.vertices[vi].co; n = (nm @ me.corners[li].normal if hasattr(me, "corners") else nm @ me.loops[li].normal).normalized()
                key = (round(co.x, 4), round(co.y, 4), round(co.z, 4), round(n.x, 2), round(n.y, 2), round(n.z, 2))
                if key not in seen: seen[key] = len(verts); verts.append((conv(co), conv(n)))
                idx.append(seen[key])
        def pad():
            while len(blob) % 4: blob.extend(b"\0")
        off = len(blob)
        for (p, n) in verts: blob.extend(struct.pack("<3h", *(max(-32767, min(32767, round(c * 8192))) for c in (p[0] - px, p[1] - py, p[2] - pz))))
        pad(); noff = len(blob)
        for (p, n) in verts: blob.extend(struct.pack("<3b", *(max(-127, min(127, round(c * 127))) for c in n)))
        pad(); ioff = len(blob)
        blob.extend(struct.pack(f"<{len(idx)}H", *idx)); pad()
        manifest["groups"][gname]["parts"].append({"name": o.name, "mat": o["mat"], "v": off, "nv": noff, "n": len(verts), "i": ioff, "c": len(idx)})
        ev.to_mesh_clear()
open(f"{out_dir}/racers.bin", "wb").write(blob)
json.dump(manifest, open(f"{out_dir}/racers.json", "w"), separators=(",", ":"))
print("bytes", len(blob), "parts", sum(len(g["parts"]) for g in manifest["groups"].values()))
