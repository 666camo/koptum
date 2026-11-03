from pathlib import Path
p=Path('app/components/Navbar.tsx');b=p.read_bytes();b=b.replace(bytes([0x97]),'—'.encode('utf-8'));p.write_bytes(b)
