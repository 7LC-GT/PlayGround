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

def simplify(src, dst, cell, use_uv, uv_materials=None, preserve_small=0):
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
            # Tiny parts (lamps, mirrors, fans, radiators) collapse to nothing
            # under clustering, so keep them exactly as authored.
            if preserve_small and len(idx) // 3 <= preserve_small:
                pattrs = {'POSITION': add_accessor(pos, 5126, 'VEC3', 3, True)}
                if 'NORMAL' in attrs:
                    nrm, _ = accessor_values(gltf, binbuf, attrs['NORMAL'])
                    pattrs['NORMAL'] = add_accessor(nrm, 5126, 'VEC3', 3)
                if 'TEXCOORD_0' in attrs:
                    uvv, _ = accessor_values(gltf, binbuf, attrs['TEXCOORD_0'])
                    pattrs['TEXCOORD_0'] = add_accessor(uvv, 5126, 'VEC2', 2)
                ctype = 5123 if len(pos) // 3 <= 65535 else 5125
                iattr = add_accessor(idx, ctype, 'SCALAR', 1)
                new_prims.append({'attributes': pattrs, 'indices': iattr, 'material': prim.get('material', 0), 'mode': 4})
                total_tris += len(idx) // 3
                continue
            uv = None
            want_uv = use_uv
            if uv_materials is not None:
                mi = prim.get('material')
                mat_name = gltf.get('materials', [])[mi].get('name', '') if mi is not None else ''
                want_uv = mat_name in uv_materials
            if want_uv and 'TEXCOORD_0' in attrs:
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

    # Preserve embedded image bytes from the source GLB before replacing the
    # bufferView table (models such as the Sportster GTS embed their livery).
    for img in gltf.get('images', []):
        if 'bufferView' in img:
            bv = gltf['bufferViews'][img['bufferView']]
            off = bv.get('byteOffset', 0)
            img['bufferView'] = add_view(binbuf[off:off + bv['byteLength']])

    gltf['meshes'] = new_meshes
    gltf['accessors'] = new_accessors
    gltf['bufferViews'] = new_views
    gltf['buffers'] = [{'byteLength': len(new_bin)}]
    write_glb(dst, gltf, bytes(new_bin))
    print(f'{src} -> {dst}: {total_tris} tris, {len(new_bin)/1024:.0f} KB')

def strip_extra_textures(path, keep_materials, solid_colors):
    """Drop embedded textures the low-spec model does not need.

    The software variant keeps only the livery map; every other textured
    material falls back to a flat linear base colour so SwiftShader does not
    upload and sample a dozen unused maps.
    """
    gltf, binbuf = read_glb(path)
    for mat in gltf.get('materials', []):
        name = mat.get('name', '')
        pbr = mat.setdefault('pbrMetallicRoughness', {})
        if name not in keep_materials:
            for key in ('baseColorTexture', 'metallicRoughnessTexture'):
                pbr.pop(key, None)
            for key in ('normalTexture', 'occlusionTexture', 'emissiveTexture'):
                mat.pop(key, None)
            if name in solid_colors:
                c = solid_colors[name]
                pbr['baseColorFactor'] = [c[0], c[1], c[2], 1.0]

    used = set()
    def collect(obj):
        if isinstance(obj, dict):
            for k, v in obj.items():
                if k.lower().endswith('texture') and isinstance(v, dict) and 'index' in v:
                    used.add(v['index'])
                collect(v)
        elif isinstance(obj, list):
            for x in obj:
                collect(x)
    collect(gltf.get('materials', []))

    old_textures = gltf.get('textures', [])
    new_textures = []
    tex_remap = {}
    for old_idx in sorted(used):
        tex_remap[old_idx] = len(new_textures)
        new_textures.append(old_textures[old_idx].copy())
    def remap_texture_refs(obj):
        if isinstance(obj, dict):
            for k, v in obj.items():
                if k.lower().endswith('texture') and isinstance(v, dict) and 'index' in v:
                    v['index'] = tex_remap[v['index']]
                else:
                    remap_texture_refs(v)
        elif isinstance(obj, list):
            for x in obj:
                remap_texture_refs(x)
    remap_texture_refs(gltf.get('materials', []))
    if new_textures:
        gltf['textures'] = new_textures
    else:
        gltf.pop('textures', None)

    old_images = gltf.get('images', [])
    used_images = sorted({t['source'] for t in new_textures if 'source' in t})
    keep_views = set()
    for acc in gltf.get('accessors', []):
        if 'bufferView' in acc:
            keep_views.add(acc['bufferView'])
    for src_idx in used_images:
        bv_idx = old_images[src_idx].get('bufferView')
        if bv_idx is not None:
            keep_views.add(bv_idx)

    new_views = []
    new_bin = bytearray()
    view_remap = {}
    for old_idx in sorted(keep_views):
        bv = gltf['bufferViews'][old_idx]
        off = bv.get('byteOffset', 0)
        raw = binbuf[off:off + bv['byteLength']]
        while len(new_bin) % 4:
            new_bin.append(0)
        nbv = {k: v for k, v in bv.items() if k not in ('byteOffset', 'buffer')}
        nbv['buffer'] = 0
        nbv['byteOffset'] = len(new_bin)
        new_bin.extend(raw)
        view_remap[old_idx] = len(new_views)
        new_views.append(nbv)
    for acc in gltf.get('accessors', []):
        if 'bufferView' in acc:
            acc['bufferView'] = view_remap[acc['bufferView']]
    new_images = []
    image_remap = {}
    for old_idx in sorted(used_images):
        img = old_images[old_idx].copy()
        if 'bufferView' in img:
            img['bufferView'] = view_remap[img['bufferView']]
        image_remap[old_idx] = len(new_images)
        new_images.append(img)
    for tex in new_textures:
        if 'source' in tex:
            tex['source'] = image_remap[tex['source']]
    if new_images:
        gltf['images'] = new_images
    else:
        gltf.pop('images', None)
    gltf['bufferViews'] = new_views
    gltf['buffers'] = [{'byteLength': len(new_bin)}]
    write_glb(path, gltf, bytes(new_bin))
    print(f'{path} stripped: {len(new_images)} image(s), {len(new_bin)/1024:.0f} KB')

if __name__ == '__main__':
    base = sys.argv[1] if len(sys.argv) > 1 else '.'
    # Software-rasteriser variants: clustered hard enough to cut hero-car
    # triangles by ~94% (Vanguard) / ~80% (Kestrel) while keeping silhouettes,
    # livery UVs and animated wheel/steering nodes intact.
    simplify(f'{base}/public/models/vanguard.glb', f'{base}/public/models/vanguard-low.glb', 0.115, False)
    simplify(f'{base}/public/models/kestrel-r.glb', f'{base}/public/models/kestrel-r-low.glb', 0.13, True)
    # Cockpit steering wheel: preserve the rim, spokes and texture UVs but
    # cluster the dense source mesh for software rasterisers.
    simplify(f'{base}/public/models/kestrel-steering-wheel.glb', f'{base}/public/models/kestrel-steering-wheel-low.glb', 0.02, True)
    # Sportster GTS: keep the livery UVs while clustering wheels and
    # mechanical parts without UV keys so its software variant stays in the
    # same triangle budget as the other hero cars. Tiny lamp/mirror parts are
    # preserved exactly, and only the livery map is embedded in the low GLB.
    sportster_low = f'{base}/public/models/sportster-gts-low.glb'
    simplify(f'{base}/public/models/sportster-gts.glb', sportster_low, 0.12, True,
             uv_materials={'Paintjob'}, preserve_small=150)
    strip_extra_textures(sportster_low, {'Paintjob'}, {
        'Board': [0.035, 0.035, 0.038],
        'BodyFrame': [0.12, 0.115, 0.11],
        'Disc': [0.06, 0.062, 0.07],
        'Klotz': [0.35, 0.008, 0.008],
        'Engine': [0.075, 0.075, 0.075],
        'Frame': [0.32, 0.012, 0.012],
        'Radiator': [0.12, 0.12, 0.13],
        'Underbody': [0.025, 0.026, 0.028],
        'Tire': [0.02, 0.02, 0.022],
        'Headlight': [0.85, 0.92, 1.0],
    })
    # Arclight E Hybrid: clustering keeps the body silhouette, spinning wheel
    # hierarchy and fixed calipers while dropping the carbon/tyre maps to flat
    # base colours for software rasterisers.
    arclight_low = f'{base}/public/models/arclight-low.glb'
    simplify(f'{base}/public/models/arclight.glb', arclight_low, 0.115, False, preserve_small=150)
    strip_extra_textures(arclight_low, set(), {
        'Carbon': [0.012, 0.013, 0.015],
        'Tire': [0.012, 0.012, 0.013],
        'Paint': [0.58, 0.014, 0.018],
    })
