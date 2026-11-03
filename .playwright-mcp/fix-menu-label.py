from pathlib import Path
p=Path('app/components/Navbar.tsx');s=p.read_text(encoding='utf-8').replace('                    data-text={link.label}','                    data-text={link.label}\n                    aria-label={link.label}').replace('className={`navbar${scrolled ? " scrolled" : ""}`}\n\n','className={`navbar${scrolled ? " scrolled" : ""}`}\n');p.write_text(s,encoding='utf-8')
