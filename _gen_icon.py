"""Generate PNG app icons for the maths app at multiple sizes.
Diagonal cyan→lime gradient, rounded square, big sigma in dark navy.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import os

SIZES = [
    (1024, 'icon-1024.png'),
    (512,  'icon-512.png'),
    (192,  'icon-192.png'),
    (180,  'apple-touch-icon.png'),
    (32,   'favicon-32.png'),
]

FONT_CANDIDATES = [
    'C:/Windows/Fonts/seguisb.ttf',   # Segoe UI Semibold
    'C:/Windows/Fonts/segoeui.ttf',
    'C:/Windows/Fonts/cambriab.ttf',  # Cambria Bold
    'C:/Windows/Fonts/cambria.ttc',
    'C:/Windows/Fonts/georgiab.ttf',
    'C:/Windows/Fonts/georgia.ttf',
    'C:/Windows/Fonts/arialbd.ttf',
    'C:/Windows/Fonts/arial.ttf',
]

def pick_font(size):
    for p in FONT_CANDIDATES:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def make_icon(size):
    # Vectorised diagonal gradient cyan (#22d3ee) -> lime (#a3e635)
    ys = np.arange(size).reshape(-1, 1) / (size - 1)
    xs = np.arange(size).reshape(1, -1) / (size - 1)
    t = (xs + ys) / 2  # 0..1 along diagonal
    r = (34  + (163 - 34)  * t) .astype(np.uint8)
    g = (211 + (230 - 211) * t) .astype(np.uint8)
    b = (238 + (53  - 238) * t) .astype(np.uint8)
    rgb = np.stack([np.broadcast_to(r, (size, size)),
                    np.broadcast_to(g, (size, size)),
                    np.broadcast_to(b, (size, size))], axis=-1)
    grad = Image.fromarray(rgb, mode='RGB').convert('RGBA')

    # Rounded square mask
    mask = Image.new('L', (size, size), 0)
    md = ImageDraw.Draw(mask)
    radius = int(size * 0.22)
    md.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)

    # Apply mask
    canvas = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    canvas.paste(grad, (0, 0), mask)

    # Draw the sigma
    font = pick_font(int(size * 0.66))
    draw = ImageDraw.Draw(canvas)
    text = '∑'  # ∑
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - tw) / 2 - bbox[0]
    y = (size - th) / 2 - bbox[1] - size * 0.02  # nudge up a touch
    draw.text((x, y), text, font=font, fill=(3, 18, 36, 255))
    return canvas

for size, name in SIZES:
    img = make_icon(size)
    img.save(name, 'PNG')
    print(f'  {name:24s} {size}x{size}')

print('done')
