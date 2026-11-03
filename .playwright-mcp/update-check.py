from pathlib import Path
p=Path('.playwright-mcp/check-cart.cjs');s=p.read_text().replace("getByRole('img',{name:`Ilustrasi cup KopTum ${name}`})", "getByRole('group',{name:`Pilihan cup KopTum ${name}`})");p.write_text(s)
