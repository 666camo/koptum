from pathlib import Path
p=Path('app/globals.css');s=p.read_text(encoding='utf-8');s+='\n.about-label, .bento-label, .stats-label, .footer-col h4, .bento-card-label { color: var(--brand-dark); }\n';p.write_text(s,encoding='utf-8')
p=Path('.playwright-mcp/check-contrast.py');s=p.read_text(encoding='utf-8-sig').replace("('8e5d00','e6d9c7')","('704900','e6d9c7')");p.write_text(s,encoding='utf-8')
