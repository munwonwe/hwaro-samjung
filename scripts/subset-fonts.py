"""Build the two local typography subsets from upstream variable TTFs.

Usage: python scripts/subset-fonts.py NotoSansKR.ttf NotoSerifKR.ttf
Run from the project directory with fonttools and brotli installed.
"""
from pathlib import Path
from sys import argv
from fontTools import subset

if len(argv) != 3:
    raise SystemExit(__doc__)

copy = "".join(path.read_text(encoding="utf-8") for path in sorted(Path("src").glob("*.ts")))
characters = "".join(sorted(set(copy) | {chr(code) for code in range(32, 127)}))
for source, target in zip(argv[1:], ("sans", "serif"), strict=True):
    options = subset.Options()
    options.flavor = "woff2"
    font = subset.load_font(source, options)
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=characters)
    subsetter.subset(font)
    subset.save_font(font, f"public/fonts/hwaro-{target}.woff2", options)
