from pathlib import Path
p=Path('app/globals.css');s=p.read_text(encoding='utf-8').replace('top: -19px; mix-blend-mode: multiply;', 'top: -19px; filter: brightness(1.12); mix-blend-mode: multiply;').replace('filter: grayscale(1) invert(1); mix-blend-mode: screen;', 'filter: brightness(1.12) grayscale(1) invert(1); mix-blend-mode: screen;');p.write_text(s,encoding='utf-8')
