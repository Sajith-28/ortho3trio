from pathlib import Path
from PIL import Image

source = Path('Ortho 3 Trio Medical Team Poster.png')
out_dir = Path('public/images/landing')
out_dir.mkdir(parents=True, exist_ok=True)

with Image.open(source) as original:
    image = original.convert('RGB')
    for width in (480, 720, 941):
        variant = image.copy()
        if variant.width > width:
            height = round(variant.height * width / variant.width)
            variant = variant.resize((width, height), Image.Resampling.LANCZOS)
        filename = 'team-poster-mobile.webp' if width == 941 else f'team-poster-mobile-{width}.webp'
        target = out_dir / filename
        variant.save(target, 'WEBP', quality=86, method=6)
        print(f'created {target}: {variant.size} ({target.stat().st_size:,} bytes)')
