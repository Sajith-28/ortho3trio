from PIL import Image
import numpy as np
from pathlib import Path

source = Image.open('logo rela.jpeg').convert('RGB')
pixels = np.asarray(source).astype(np.float32)
targets = np.array([[0, 120, 120], [195, 96, 75]], dtype=np.float32)
distance_teal = np.sum((pixels - targets[0]) ** 2, axis=2)
distance_terracotta = np.sum((pixels - targets[1]) ** 2, axis=2)
choose_teal = distance_teal <= distance_terracotta
target_pixels = np.where(choose_teal[:, :, None], targets[0], targets[1])
vectors = 255.0 - target_pixels
alpha = np.clip(np.sum((255.0 - pixels) * vectors, axis=2) / np.sum(vectors ** 2, axis=2), 0, 1)
white_background = (pixels.mean(axis=2) > 248) & (pixels.min(axis=2) > 241)
alpha[(alpha < 0.12) | white_background] = 0
rgba_array = np.dstack((np.round(target_pixels).astype(np.uint8), np.round(alpha * 255).astype(np.uint8)))
rgba = Image.fromarray(rgba_array)
box = rgba.getchannel('A').getbbox()
print('logo bbox:', box)
left, top, right, bottom = box
pad = 8
logo = rgba.crop((max(0, left - pad), max(0, top - pad), min(rgba.width, right + pad), min(rgba.height, bottom + pad)))
Path('src/assets/brand').mkdir(parents=True, exist_ok=True)
logo.save('src/assets/brand/ortho3trio-logo.png', optimize=True)

dark_pixels = np.asarray(logo).copy()
dark_pixels[np.all(dark_pixels[:, :, :3] == [0, 120, 120], axis=2), :3] = [105, 201, 194]
dark_pixels[np.all(dark_pixels[:, :, :3] == [195, 96, 75], axis=2), :3] = [240, 176, 160]
Image.fromarray(dark_pixels).save('src/assets/brand/ortho3trio-logo-on-dark.png', optimize=True)

mark = rgba.crop((650, 535, 810, 790))
mark_box = mark.getchannel('A').getbbox()
print('mark bbox:', mark_box)
if mark_box:
    mark = mark.crop((max(0, mark_box[0] - 6), max(0, mark_box[1] - 6), min(mark.width, mark_box[2] + 6), min(mark.height, mark_box[3] + 6)))
Path('public').mkdir(exist_ok=True)
mark.thumbnail((92, 112), Image.Resampling.LANCZOS)
favicon = Image.new('RGBA', (128, 128), (255, 255, 255, 255))
favicon.alpha_composite(mark, ((128 - mark.width) // 2, (128 - mark.height) // 2))
favicon.save('public/favicon.png', optimize=True)

icon = Image.new('RGBA', (180, 180), (255, 255, 255, 255))
mark.thumbnail((132, 132), Image.Resampling.LANCZOS)
icon.alpha_composite(mark, ((180 - mark.width) // 2, (180 - mark.height) // 2))
icon.save('public/apple-touch-icon.png', optimize=True)
print('created:', logo.size, 'favicon:', mark.size)
