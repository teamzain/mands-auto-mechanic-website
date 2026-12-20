"""One shared colour grade for every photo and the hero video, so they all read as one set.

Steps, in order:
  1. white balance pulled 60% of the way toward neutral grey (gray-world), so cool, neutral and warm shots meet in the middle
  2. a light warm tint (the site's beige and red palette)
  3. saturation down to 74%, then 14% of a shared warm tone mixed in, so strongly tinted shots meet the rest
  4. a soft film curve: blacks lifted a touch, highlights rolled off, gentle S in the mids

Usage:
  python -I grade.py image <in> <out-jpg> <out-webp> [width height]   grade one still (optionally resize)
  python -I grade.py cube <in-frame> <out.cube>                        write a 3D LUT for ffmpeg, with the white balance measured on <in-frame>
"""
import sys
import numpy as np
from PIL import Image

WB_STRENGTH = .7
WARM = np.array([1.035, 1.0, .955])
SAT = .74
TONE = np.array([1.07, 1.0, .9])  # shared warm tone every image is nudged toward
TONE_MIX = .14


def wb_gains(arr):
    # arr: float 0..1, HxWx3. Ignore near-black and near-white pixels when measuring.
    lum = arr.mean(axis=2)
    m = (lum > .08) & (lum < .92)
    px = arr[m] if m.sum() > 1000 else arr.reshape(-1, 3)
    means = px.mean(axis=0)
    grey = means.mean()
    full = grey / np.maximum(means, 1e-4)
    return 1 + (full - 1) * WB_STRENGTH


def curve(x):
    # lift blacks to ~4%, roll highlights off at ~96%, gentle S between
    s = np.clip(x + .35 * x * (1 - x) * (2 * x - 1), 0, 1)  # mild S: darks a touch darker, lights a touch lighter
    return .04 + s * .92


def apply(arr, gains):
    a = np.clip(arr * gains * WARM, 0, 1)
    lum = (a * np.array([.2126, .7152, .0722])).sum(axis=2, keepdims=True)
    a = np.clip(lum + (a - lum) * SAT, 0, 1)
    a = np.clip(a * (1 - TONE_MIX) + lum * TONE * TONE_MIX, 0, 1)
    return curve(a)


def image(src, out_jpg, out_webp, size=None):
    im = Image.open(src).convert('RGB')
    if size:
        im = im.resize(size, Image.LANCZOS)
    arr = np.asarray(im).astype(np.float32) / 255
    g = wb_gains(arr)
    res = Image.fromarray((apply(arr, g) * 255 + .5).astype(np.uint8))
    res.save(out_jpg, quality=80, optimize=True, progressive=True)
    if out_webp != '-':
        res.save(out_webp, quality=76)
    return g


def cube(frame, out, n=33):
    arr = np.asarray(Image.open(frame).convert('RGB')).astype(np.float32) / 255
    g = wb_gains(arr)
    r = np.linspace(0, 1, n)
    # .cube order: red changes fastest, then green, then blue
    b, gg, rr = np.meshgrid(r, r, r, indexing='ij')
    grid = np.stack([rr, gg, b], axis=-1).reshape(-1, 1, 3)
    vals = apply(grid, g).reshape(-1, 3)
    with open(out, 'w') as f:
        f.write(f'LUT_3D_SIZE {n}\n')
        for v in vals:
            f.write(f'{v[0]:.6f} {v[1]:.6f} {v[2]:.6f}\n')
    return g


if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'image':
        size = (int(sys.argv[5]), int(sys.argv[6])) if len(sys.argv) > 6 else None
        print(image(sys.argv[2], sys.argv[3], sys.argv[4], size))
    elif mode == 'cube':
        print(cube(sys.argv[2], sys.argv[3]))
