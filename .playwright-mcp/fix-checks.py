from pathlib import Path
p=Path('app/components/SequenceScroll.tsx');s=p.read_text(encoding='utf-8');s=s.replace('  imagesRef.current = images;\n','');s=s.replace('  useEffect(() => {\n    if (images.length > 0)', '  useEffect(() => {\n    imagesRef.current = images;\n    if (images.length > 0)');p.write_text(s,encoding='utf-8')
p=Path('app/layout.tsx');s=p.read_text(encoding='utf-8');a=s.index('        <link\n          href=');b=s.index('\n      </head>',a);s=s[:a]+s[b:];p.write_text(s,encoding='utf-8')
p=Path('app/globals.css');s=p.read_text(encoding='utf-8');s='@import url("https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap");\n'+s;p.write_text(s,encoding='utf-8')
