"""Image pipeline: converts original site assets into responsive WebP files.

Usage:
  python3 _src/tools/images.py <originals_dir> <repo_root>

<originals_dir> mirrors the original site's paths (e.g. <dir>/public/files/...).
Writes assets/img/** and _src/data/images.json (path -> sizes manifest).
"""
import hashlib
import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor

from PIL import Image, ImageOps

SRC, ROOT = sys.argv[1], sys.argv[2]
OUT_DIR = os.path.join(ROOT, 'assets', 'img')
DATA = os.path.join(ROOT, '_src', 'data')

# (path regex, widths, quality, group)
RULES = [
    (r'/gallery/visual/', [640, 1280, 1920], 74, 'visual'),
    (r'/gallery/realizovano/', [480, 960, 1440], 68, 'realized'),
    (r'/gallery/sales_office/', [480, 960, 1600], 72, 'office'),
    (r'/gallery/maket/', [480, 960, 1600], 72, 'maket'),
    (r'/home_slider/.*\.jpg$', [905], 76, 'home'),
    (r'/houses/', [800, 1310], 74, 'home'),
    (r'/genplan/gen_', [800, 1300], 84, 'genplan'),
    (r'/flats/7/.*/floor_', [1000, 1600], 90, 'plans'),
    (r'/flats/7/', [640, 1100], 90, 'plans'),
    (r'/hid_bud/', [400, 1024], 58, 'construction'),
    (r'/news/', [480, 960], 72, 'news'),
    (r'/docs/.*\.(jpg|png)$', [480], 80, 'docs'),
    (r'/uchasniki/', [400], 90, 'brand'),
    (r'/img/pres_form_bg_new\.png$', [640, 1216], 82, 'brand'),
    (r'/bg/bg_umovu_2\.png$', [800, 1423], 80, 'brand'),
]


def slug(path):
    base = os.path.splitext(os.path.basename(path))[0]
    s = re.sub(r'[^a-zA-Z0-9]+', '-', base).strip('-').lower()
    h = hashlib.md5(path.encode()).hexdigest()[:6]
    return (s[:40] or 'img') + '-' + h


def rule_for(path):
    for rx, widths, q, group in RULES:
        if re.search(rx, path):
            return widths, q, group
    return None


def process(path):
    r = rule_for(path)
    if not r:
        return None
    widths, q, group = r
    src = os.path.join(SRC, path.lstrip('/'))
    if not os.path.exists(src):
        return None
    try:
        im = Image.open(src)
        im = ImageOps.exif_transpose(im)
    except Exception as e:  # noqa
        print('ERR', path, e)
        return None
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if has_alpha else 'RGB')
    W, H = im.size
    name = slug(path)
    os.makedirs(os.path.join(OUT_DIR, group), exist_ok=True)
    files = {}
    for w in sorted(set(min(w, W) for w in widths)):
        rel = f'assets/img/{group}/{name}-{w}.webp'
        dst = os.path.join(ROOT, rel)
        if not os.path.exists(dst):
            h = round(H * w / W)
            out = im if w == W else im.resize((w, h), Image.LANCZOS)
            out.save(dst, 'WEBP', quality=q, method=6)
        files[w] = rel
    return path, {'w': W, 'h': H, 'files': files}


def main():
    paths = []
    for dp, _, fns in os.walk(SRC):
        for fn in fns:
            if fn.lower().endswith(('.jpg', '.jpeg', '.png')):
                p = '/' + os.path.relpath(os.path.join(dp, fn), SRC).replace(os.sep, '/')
                if rule_for(p):
                    paths.append(p)
    manifest = {}
    with ProcessPoolExecutor() as ex:
        for res in ex.map(process, sorted(paths), chunksize=4):
            if res:
                manifest[res[0]] = res[1]
    json.dump(manifest, open(os.path.join(DATA, 'images.json'), 'w'), ensure_ascii=False, indent=0)
    print('images', len(manifest))


if __name__ == '__main__':
    main()
