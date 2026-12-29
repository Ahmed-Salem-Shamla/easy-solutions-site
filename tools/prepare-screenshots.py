"""Crops the Easy Solutions screenshots, hides private details and writes webp files.

Run: python tools/prepare-screenshots.py <folder with client-side and admin-side> assets/images
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2])
CHROME = [(51, 60, 77), (68, 71, 78), (29, 38, 54)]
W, H, SMALL = 1600, 640, 800
FONT = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'

SITE = {'home': 1, 'intro': 2, 'about': 6, 'skills': 8, 'education': 10, 'certificates': 12,
        'services': 14, 'blog': 23, 'article': 24, 'faq': 26, 'contact': 21, 'footer': 22}
DASH = {'welcome': 1, 'statistics': 2, 'charts': 4, 'activity': 6, 'products': 8,
        'product-editor': 12, 'blogs': 13, 'blog-editor': 16, 'experience': 19,
        'certificates': 22, 'profile': 31, 'sign-out': 32}


def page_top(im):
    return next(y for y in range(90, 320) if im.getpixel((300, y)) not in CHROME
                and im.getpixel((300, y + 2)) not in CHROME)


def replace_text(im, box, text, size=16, color=(107, 114, 128), bg=None):
    """Paints over box and writes text at its left edge, vertically centred."""
    d = ImageDraw.Draw(im)
    fill = bg or im.getpixel((box[0] - 4, box[1]))
    d.rectangle(box, fill=fill)
    font = ImageFont.truetype(FONT, size)
    _, t, _, b = font.getbbox(text)
    d.text((box[0], (box[1] + box[3]) / 2 - (t + b) / 2), text, font=font, fill=color)


def ink_box(im, region, limit=200):
    """Bounding box of dark pixels inside region."""
    x0, y0, x1, y1 = region
    xs, ys = [], []
    for y in range(y0, y1):
        for x in range(x0, x1):
            if sum(im.getpixel((x, y))) / 3 < limit:
                xs.append(x); ys.append(y)
    return (min(xs) - 1, min(ys) - 2, max(xs) + 2, max(ys) + 2)


def crop(im, side, n):
    w, h = im.size
    top = page_top(im)
    if side == 'site' and n == 22:
        # Footer: end just above the dev badge, and swap the old number for the new one
        box = ink_box(im, (1228, h - 128, 1460, h - 92))
        replace_text(im, box, '+970 595 332 854')
        # Paint over the Next.js dev badge, then keep the page header above the footer
        ImageDraw.Draw(im).rectangle((10, h - 85, 85, h - 10), fill=im.getpixel((95, h - 90)))
        end = h - 40
        sheet = Image.new('RGB', (w - 18, 760))
        sheet.paste(im.crop((0, top, w - 18, top + 72)), (0, 0))
        sheet.paste(im.crop((0, end - 688, w - 18, end)), (0, 72))
        return sheet
    if side == 'dashboard' and n == 31:
        y = top
        replace_text(im, ink_box(im, (558, y + 655, 870, y + 685)), 'admin@easysolutions.dev',
                     size=15, color=(55, 65, 81))
        replace_text(im, ink_box(im, (910, y + 655, 1220, y + 685)), '+44 7700 900123',
                     size=15, color=(55, 65, 81))
    return im.crop((0, top, w - 18, top + 760))


def save(im, folder, name):
    (OUT / folder / 'small').mkdir(parents=True, exist_ok=True)
    big = im.resize((W, H), Image.LANCZOS)
    big.save(OUT / folder / f'{name}.webp', quality=86, method=6)
    big.resize((SMALL, SMALL * H // W), Image.LANCZOS).save(
        OUT / folder / 'small' / f'{name}.webp', quality=84, method=6)


for folder, src, shots in [('site', 'client-side', SITE), ('dashboard', 'admin-side', DASH)]:
    for name, n in shots.items():
        im = Image.open(SRC / src / f'Screenshot_{n}.png').convert('RGB')
        save(crop(im, folder, n), folder, name)
        print(folder, name)
