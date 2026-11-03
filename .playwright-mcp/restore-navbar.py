from pathlib import Path
p=Path('app/globals.css');s=p.read_text(encoding='utf-8');a=s.index('  top: max(16px');b=s.index('  display: flex;',a);s=s[:a]+'''  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0.75rem 2.5rem;
'''+s[b:];s=s.replace('.navbar-hidden { transform: translateY(calc(-100% - 32px - env(safe-area-inset-top))); }','.navbar-hidden { transform: translateY(-110%); }');a=s.index('/* Original artwork is clipped');b=s.index('.theme-toggle { width:',a);s=s[:a]+'''/* Keep the full original logo inside a circular badge. */
.navbar-logo { display: block; flex-shrink: 0; border-radius: 50%; }
.navbar-logo-badge { display: block; width: 64px; height: 64px; border-radius: 50%; overflow: hidden; background: #f1eee7; border: 1px solid var(--border); }
.navbar-logo-badge img { display: block; width: 100%; height: 100%; object-fit: contain; }
'''+s[b:];s=s.replace('''@media(max-width: 600px) {
  .navbar { left: 12px; right: 12px; top: max(12px, env(safe-area-inset-top)); padding: 0.2rem 0.75rem; border-radius: 20px; }
}''','''@media(max-width: 600px) {
  .navbar-logo-badge { width: 56px; height: 56px; }
}''');p.write_text(s,encoding='utf-8')
p=Path('app/components/Navbar.tsx');s=p.read_text(encoding='utf-8').replace('navbar-logo-crop','navbar-logo-badge');p.write_text(s,encoding='utf-8')
