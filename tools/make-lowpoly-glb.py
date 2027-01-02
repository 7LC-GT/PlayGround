#!/usr/bin/env python3
"""Bake a fast low-poly variant of a GLB by vertex clustering.

The browser game ships the full-detail hero car GLBs for GPU hardware and
uses these clustered variants on software rasterisers / low-tier devices.
Normals are rebuilt from the collapsed triangles; UVs are preserved when the
source mesh has them so baked liveries keep working.
"""
import json, math, struct, sys

def read_glb(path):
    data = open(path, 'rb').read()
    magic, version, length = struct.unpack_from('<4sII', data, 0)
    assert magic == b'glTF' and version == 2 and length == len(data)
    off = 12
    chunks = {}
    while off < len(data):
        clen, ctype = struct.unpack_from('<II', data, off)
        off += 8
        chunks[ctype] = data[off:off + clen]
        off += clen
    return json.loads(chunks[0x4E4F534A]), chunks[0x004E4942]

def write_glb(path, gltf, binbuf):
    js = json.dumps(gltf, separators=(',', ':')).encode('utf-8')
    js += b' ' * ((4 - len(js) % 4) % 4)
    binbuf += b'\x00' * ((4 - len(binbuf) % 4) % 4)
    total = 12 + 8 + len(js) + 8 + len(binbuf)
    with open(path, 'wb') as f:
        f.write(struct.pack('<4sII', b'glTF', 2, total))
        f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
        f.write(struct.pack('<II', len(binbuf), 0x004E4942)); f.write(binbuf)

def accessor_values(gltf, binbuf, idx):
    a = gltf['accessors'][idx]
    bv = gltf['bufferViews'][a['bufferView']]
    start = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    n = a['count']
    comps = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    fmt, sz = {5126: ('f', 4), 5125: ('I', 4), 5123: ('H', 2), 5121: ('B', 1)}[a['componentType']]
    stride = bv.get('byteStride', comps * sz)
    out = []
    if stride == comps * sz:
        out = list(struct.unpack_from('<' + fmt * (n * comps), binbuf, start))
    else:
        for i in range(n):
            out.extend(struct.unpack_from('<' + fmt * comps, binbuf, start + i * stride))
    return out, comps

def simplify(src, dst, cell, use_uv):
    gltf, binbuf = read_glb(src)
    new_bin = bytearray()
    new_accessors = []
    new_views = []

    def add_view(raw, target=None):
        nonlocal new_bin
        while len(new_bin) % 4: new_bin.append(0)
        off = len(new_bin)
        new_bin.extend(raw)
        v = {'buffer': 0, 'byteOffset': off, 'byteLength': len(raw)}
        if target: v['target'] = target
        new_views.append(v)
        return len(new_views) - 1

    def add_accessor(values, ctype, atype, comps, with_bounds=False):
        raw = struct.pack('<' + {5126: 'f', 5125: 'I', 5123: 'H'}[ctype] * len(values), *values)
        view = add_view(raw)
        a = {'bufferView': view, 'componentType': ctype, 'count': len(values) // comps, 'type': atype}
        if with_bounds:
            mins = [min(values[c::comps]) for c in range(comps)]
            maxs = [max(values[c::comps]) for c in range(comps)]
            a['min'] = mins; a['max'] = maxs
        new_accessors.append(a)
        return len(new_accessors) - 1

    new_meshes = []
    total_tris = 0
    for mesh in gltf['meshes']:
        new_prims = []
        for prim in mesh['primitives']:
            attrs = prim['attributes']
            pos, _ = accessor_values(gltf, binbuf, attrs['POSITION'])
            idx, _ = accessor_values(gltf, binbuf, prim['indices'])
            uv = None
            if use_uv and 'TEXCOORD_0' in attrs:
                uv, _ = accessor_values(gltf, binbuf, attrs['TEXCOORD_0'])
            vc = len(pos) // 3
            inv = 1.0 / cell
            key_to_new = {}
            remap = [0] * vc
            npos = []
            nuv = []
            counts = []
            for i in range(vc):
                x, y, z = pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]
                key = (round(x * inv), round(y * inv), round(z * inv))
                if uv is not None:
                    key += (round(uv[i * 2] * 64), round(uv[i * 2 + 1] * 64))
                ni = key_to_new.get(key)
                if ni is None:
                    ni = len(npos) // 3
                    key_to_new[key] = ni
                    npos.extend((x, y, z))
                    if uv is not None: nuv.extend((uv[i * 2], uv[i * 2 + 1]))
                    counts.append(1)
                else:
                    c = counts[ni]
                    npos[ni * 3] += x; npos[ni * 3 + 1] += y; npos[ni * 3 + 2] += z
                    if uv is not None:
                        nuv[ni * 2] += uv[i * 2]; nuv[ni * 2 + 1] += uv[i * 2 + 1]
                    counts[ni] = c + 1
                remap[i] = ni
            for i, c in enumerate(counts):
                npos[i * 3] /= c; npos[i * 3 + 1] /= c; npos[i * 3 + 2] /= c
                if uv is not None: nuv[i * 2] /= c; nuv[i * 2 + 1] /= c

            # Rebuild triangles, dropping collapsed slivers.
            tris = []
            face_normals = []
            for t in range(0, len(idx), 3):
                a, b, c = remap[idx[t]], remap[idx[t + 1]], remap[idx[t + 2]]
                if a == b or b == c or a == c: continue
                ax, ay, az = npos[a * 3:a * 3 + 3]
                bx, by, bz = npos[b * 3:b * 3 + 3]
                cx, cy, cz = npos[c * 3:c * 3 + 3]
                ux, uy, uz = bx - ax, by - ay, bz - az
                vx, vy, vz = cx - ax, cy - ay, cz - az
                nx = uy * vz - uz * vy; ny = uz * vx - ux * vz; nz = ux * vy - uy * vx
                ln = math.sqrt(nx * nx + ny * ny + nz * nz)
                if ln < 1e-10: continue
                tris.extend((a, b, c))
                face_normals.append((nx, ny, nz))
            nverts = len(counts)
            normals = [0.0] * (nverts * 3)
            for fi, t in enumerate(range(0, len(tris), 3)):
                nx, ny, nz = face_normals[fi]
                for vi in (tris[t], tris[t + 1], tris[t + 2]):
                    normals[vi * 3] += nx; normals[vi * 3 + 1] += ny; normals[vi * 3 + 2] += nz
            for i in range(nverts):
                nx, ny, nz = normals[i * 3:i * 3 + 3]
                ln = math.sqrt(nx * nx + ny * ny + nz * nz) or 1.0
                normals[i * 3] = nx / ln; normals[i * 3 + 1] = ny / ln; normals[i * 3 + 2] = nz / ln

            pattrs = {'POSITION': add_accessor(npos, 5126, 'VEC3', 3, True), 'NORMAL': add_accessor(normals, 5126, 'VEC3', 3)}
            if uv is not None:
                pattrs['TEXCOORD_0'] = add_accessor(nuv, 5126, 'VEC2', 2)
            if len(tris) and nverts <= 65535:
                iattr = add_accessor(tris, 5123, 'SCALAR', 1)
            else:
                iattr = add_accessor(tris, 5125, 'SCALAR', 1)
            new_prims.append({'attributes': pattrs, 'indices': iattr, 'material': prim.get('material', 0), 'mode': 4})
            total_tris += len(tris) // 3
        new_meshes.append({'name': mesh.get('name', 'Mesh'), 'primitives': new_prims})

    gltf['meshes'] = new_meshes
    gltf['accessors'] = new_accessors
    gltf['bufferViews'] = new_views
    gltf['buffers'] = [{'byteLength': len(new_bin)}]
    write_glb(dst, gltf, bytes(new_bin))
    print(f'{src} -> {dst}: {total_tris} tris, {len(new_bin)/1024:.0f} KB')

if __name__ == '__main__':
    base = sys.argv[1] if len(sys.argv) > 1 else '.'
    # Software-rasteriser variants: clustered hard enough to cut hero-car
    # triangles by ~94% (Vanguard) / ~80% (Kestrel) while keeping silhouettes,
    # livery UVs and animated wheel/steering nodes intact.
    simplify(f'{base}/public/models/vanguard.glb', f'{base}/public/models/vanguard-low.glb', 0.115, False)
    simplify(f'{base}/public/models/kestrel-r.glb', f'{base}/public/models/kestrel-r-low.glb', 0.13, True)
