#!/usr/bin/env python3
"""
Worst-case text contrast over the Liquid Glass tiers (needs Pillow only).

For each tier this blurs the wallpaper (as backdrop-filter does), applies the weakest part of the
scrim, the ambient light layer, the tier's dark tint and the brightest part of the specular sheen,
then reports the lowest WCAG contrast ratio found for each text colour.

Values mirror src/styles/liquid-glass.css, background.css and globals.css. Keep them in sync.

Usage: python3 scripts/contrast-check.py [wallpaper.webp] [--brightness 0.7]
  --brightness  multiply the wallpaper by this factor first (to preview a darker asset)
"""
import argparse
import sys
from PIL import Image, ImageFilter

parser = argparse.ArgumentParser()
parser.add_argument("path", nargs="?", default="src/assets/images/liquid-bg.webp")
parser.add_argument("--brightness", type=float, default=1.0)
parser.add_argument("--percentile", type=float, default=0.0, help="report this percentile instead of the absolute worst pixel")
parser.add_argument("--quiet", action="store_true")
parser.add_argument("--nested", type=float, default=0.06, help="white overlay of nested cards (bg-white/5 to /8) inside panels")
parser.add_argument("--tint-add", type=float, default=0.0, help="add this to every tier tint (preview denser glass)")
parser.add_argument("--secondary", type=float, default=0.92, help="alpha of --text-secondary")
parser.add_argument("--muted", type=float, default=0.88, help="alpha of --text-muted")
args = parser.parse_args()

SIZE = (256, 144)  # downsampled: plenty for a heavily blurred backdrop
img = Image.open(args.path).convert("RGB").resize(SIZE)
if args.brightness != 1.0:
    img = img.point(lambda v: v * args.brightness)

BASE = (11, 17, 30)  # --glass-base-rgb
SCRIM = (7, 11, 20)  # background.css scrim colour
SCRIM_MIN_ALPHA = 0.08  # weakest part of the scrim gradient
LIGHT = (190, 215, 235)  # .liquid-bg__light cool light, screen-blended
LIGHT_ALPHA = 0.22
WHITE = (246, 248, 252)

# tier: (blur px at 1440px width, tint alpha, brightest sheen alpha)
TIERS = {
    "light": (12, 0.42, 0.05 * 1.5),
    "secondary": (20, 0.52, 0.07 * 1.5),
    "primary": (28, 0.58, 0.08 * 1.5),
    "floating": (36, 0.54, 0.10 * 1.5),
}
# text colour: alpha of --text-* over the panel
TEXT = {"primary": 1.0, "secondary": args.secondary, "muted": args.muted}


def mix(a, b, t):
    return tuple(x * (1 - t) + y * t for x, y in zip(a, b))


def screen(a, b, t):
    return tuple(255 - (255 - x) * (1 - (y / 255) * t) for x, y in zip(a, b))


def lum(rgb):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4

    r, g, b = (ch(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    hi, lo = max(a, b), min(a, b)
    return (hi + 0.05) / (lo + 0.05)


if not args.quiet:
    print(f"Wallpaper: {args.path}  brightness x{args.brightness}\n")
    print(f"{'tier':<10} " + " ".join(f"{k:<12}" for k in TEXT))
failed = False
summary = {}
for tier, (blur, tint, sheen) in TIERS.items():
    tint = min(0.95, tint + args.tint_add)
    blurred = img.filter(ImageFilter.GaussianBlur(blur * SIZE[0] / 1440))
    ratios = {k: [] for k in TEXT}
    for px in blurred.getdata():
        bg = mix(px, SCRIM, SCRIM_MIN_ALPHA)
        bg = screen(bg, LIGHT, LIGHT_ALPHA)
        bg = mix(bg, BASE, tint)
        bg = mix(bg, WHITE, sheen)
        bg = mix(bg, WHITE, args.nested)
        lb = lum(bg)
        for name, alpha in TEXT.items():
            ratios[name].append(contrast(lum(mix(bg, WHITE, alpha)), lb))
    row = []
    for name, values in ratios.items():
        values.sort()
        value = values[int(len(values) * args.percentile / 100)]
        summary[(tier, name)] = value
        row.append(f"{value:5.2f}{' ' if value >= 4.5 else '*'}")
        if value < 4.5:
            failed = True
    if not args.quiet:
        print(f"{tier:<10} " + " ".join(f"{c:<12}" for c in row))
if not args.quiet:
    print("\n* = below WCAG AA 4.5:1 for body text.")
    print(f"Worst overall: {min(summary.values()):.2f}")
sys.exit(1 if failed else 0)
