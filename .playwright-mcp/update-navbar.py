from pathlib import Path
p=Path('app/components/Navbar.tsx');s=p.read_text().replace('import ThemeToggle','import Image from "next/image";\nimport ThemeToggle',1).replace('          KopTum\n        </a>', '''          <span className="navbar-logo-crop">
            <Image src="/brand/koptum-original.jpg" alt="KopTum — beranda" width={864} height={864} unoptimized loading="eager" />
          </span>
        </a>''');p.write_text(s)
p=Path('app/components/ThemeToggle.tsx');s=p.read_text();s=s.replace('<span className="theme-to-dark">☾ <span>Tema gelap</span></span>','''<span className="theme-to-dark">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" /></svg>
      <span className="sr-only">Aktifkan tema gelap</span>
    </span>''').replace('<span className="theme-to-light">☀ <span>Tema terang</span></span>','''<span className="theme-to-light">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
      <span className="sr-only">Aktifkan tema terang</span>
    </span>''');p.write_text(s)
p=Path('app/globals.css');s=p.read_text();s=s.replace('  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  padding: 1.5rem 2.5rem;', '''  top: max(16px, env(safe-area-inset-top));
  left: max(16px, calc((100vw - 1080px) / 2));
  right: max(16px, calc((100vw - 1080px) / 2));
  z-index: 1000;
  padding: 0.3rem 1.25rem;
  border-radius: 24px;
  box-shadow: 0 10px 40px rgb(20 15 8 / 14%);
  backdrop-filter: blur(18px);''',1).replace('  border-bottom: 1px solid var(--border);','  border: 1px solid var(--border);',1).replace('.navbar-hidden { transform: translateY(-110%); }','.navbar-hidden { transform: translateY(calc(-100% - 32px - env(safe-area-inset-top))); }')
s+='''
/* Original artwork is clipped in the layout to exclude the account handle. */
.navbar-logo { display: block; flex-shrink: 0; border-radius: 12px; }
.navbar-logo-crop { display: block; position: relative; width: 108px; height: 68px; overflow: hidden; }
.navbar-logo-crop img { position: absolute; width: 135px; height: 135px; max-width: none; left: -13px; top: -19px; mix-blend-mode: multiply; }
html[data-theme="dark"] .navbar-logo-crop img { filter: grayscale(1) invert(1); mix-blend-mode: screen; }
.navbar { background: color-mix(in srgb, var(--surface) 94%, transparent); }
.theme-toggle { width: 44px; height: 44px; padding: 0; display: grid; place-items: center; transition: background 0.2s ease, border-color 0.2s ease; }
.theme-toggle:hover { background: color-mix(in srgb, var(--brand) 12%, transparent); border-color: var(--brand); }
.theme-to-dark, html[data-theme="dark"] .theme-to-light { display: grid; place-items: center; }
html[data-theme="dark"] .theme-to-dark { display: none; }
.navbar :is(a, button):focus-visible { outline: 2px solid var(--brand); outline-offset: 4px; }
@media(max-width: 600px) {
  .navbar { left: 12px; right: 12px; top: max(12px, env(safe-area-inset-top)); padding: 0.2rem 0.75rem; border-radius: 20px; }
}
''';p.write_text(s)
