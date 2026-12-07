from pathlib import Path
from PIL import Image

out_dir = Path('public/images/landing')
out_dir.mkdir(parents=True, exist_ok=True)

sources = [
    ('Rela Institute Ortho3trio Medical Banner.png', 'team-banner.webp', None),
    ('Modern Orthopaedic Joint Pain Banner.png', 'joint-pain-banner.webp', None),
    ('Orthopaedic Knee Examination Banner.png', 'knee-examination-banner.webp', None),
]

for source, filename, box in sources:
    image = Image.open(source).convert('RGB')
    if box is not None:
        image = image.crop(box)
    image = image.resize((1600, 900), Image.Resampling.LANCZOS)
    image.save(out_dir / filename, 'WEBP', quality=87, method=6)
    print(f'created {out_dir / filename}: {image.size}')
