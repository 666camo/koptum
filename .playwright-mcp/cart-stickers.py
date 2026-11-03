from pathlib import Path
p=Path('app/globals.css');s=p.read_text(encoding='utf-8')
s=s.replace('.cart-glow {', '.cart-stage { position: absolute; inset: 0; }\n.cart-glow {',1)
s=s.replace('left: 17%; bottom: 29%; width: 30%;','left: 12%; bottom: 29%; width: 27%;')
s=s.replace('width: 37%; height: 76%; right: 10%; bottom: 22%;','width: 32%; height: 76%; right: 24%; bottom: 22%; perspective: 900px;')
a=s.index('.cart-cup-image {');b=s.index('@media (min-width:601px)',a)
s=s[:a]+'''.cart-cup-image { object-fit: contain; opacity: 0; transform: translateX(calc(var(--cup-direction) * -32px)) rotateY(calc(var(--cup-direction) * 18deg)) rotateZ(calc(var(--cup-direction) * -3deg)) scale(0.94); transform-origin: 50% 75%; transition: opacity 0.28s ease, transform 0.5s ease; pointer-events: none; }
.cart-cup-image.active { opacity: 1; transform: none; animation: cup-arrive 0.6s cubic-bezier(0.22,1,0.36,1) both; }
@keyframes cup-arrive {
 from { opacity: 0; transform: translateX(calc(var(--cup-direction) * 38px)) translateZ(-55px) rotateY(calc(var(--cup-direction) * -22deg)) rotateZ(calc(var(--cup-direction) * 3deg)) scale(0.94); }
 to { opacity: 1; transform: translateX(0) translateZ(0) rotateY(0) rotateZ(0) scale(1); }
}
.cart-cup-shadow { position: absolute; bottom: 5%; left: 22%; width: 56%; height: 5%; border-radius: 50%; background: #302011; filter: blur(8px); pointer-events: none; }
.cart-price-sticker { position: absolute; top: 5%; right: 23%; z-index: 2; padding: 1rem 1.25rem; color: #51351b; background: #f6dda0; border: 2px solid #78532e; border-radius: 48% 44% 46% 40%; box-shadow: 3px 4px 0 #563b2420; text-align: center; transform: rotate(8deg); pointer-events: none; }
.cart-price-sticker span { display: block; font-size: 0.6rem; font-weight: 700; letter-spacing: 0.13em; }
.cart-price-sticker strong { display: block; font: 600 clamp(1.3rem,2.5vw,1.8rem)/1.4 var(--font-heading); }
.cart-selection { position: absolute; top: 28%; right: 1%; width: 23%; padding: 1.4rem; color: #47341e; background: #fff1d4; border: 1.5px solid #99764b; border-radius: 8px 18px 12px 16px; box-shadow: 5px 7px 0 #49331d16; transform: rotate(3deg); text-align: left; }
.cart-selection::before { content: ""; position: absolute; top: -11px; left: 30%; width: 40%; height: 22px; background: #dcb878b3; transform: rotate(-7deg); }
.cart-sticker-kicker { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
.cart-selection h3 { font: 500 clamp(1.8rem,3vw,2.5rem)/1.2 var(--font-heading); color: var(--flavor-ink); margin: 0.8rem 0; }
.cart-selection p { font-size: 0.95rem; line-height: 1.65; min-height: 6.6em; }
.cart-sticker-mark { display: block; border-top: 1px dashed #b99b72; margin-top: 1rem; padding-top: 0.65rem; font-family: var(--font-heading); font-size: 0.85rem; color: #78552b; }
.cart-shot-sticker { position: absolute; bottom: 7%; left: 15%; z-index: 2; padding: 0.85rem 1.2rem; background: #a63429; color: #fff1d4; border: 2px solid #ffdcaa; outline: 1px solid #7c241f; border-radius: 9px; box-shadow: 3px 4px 0 #38201335; transform: rotate(-4deg); text-align: center; }
.cart-shot-sticker > span { display: block; font-size: 0.7rem; line-height: 1.5; }
.cart-shot-sticker > span:first-child { font-weight: 800; letter-spacing: 0.15em; }
.cart-shot-sticker strong { display: block; font-size: 1.4rem; line-height: 1.5; }
.cart-shot-sticker small { font-size: 0.75rem; font-weight: 400; }
''' + s[b:]
s=s.replace('.cart-scene { min-height: 550px; } .cart-menu { width: 34%; left: 12%; }', '.cart-scene { min-height: 600px; } .cart-menu { width: 31%; left: 8%; } .cart-selection { width: 25%; padding: 1rem; right: 1%; top: 25%; } .cart-selection p { font-size: 0.85rem; }')
s=s.replace('.cart-scene { height: 470px; aspect-ratio: auto; margin-top: 2rem; }', '.cart-scene { aspect-ratio: auto; margin-top: 2rem; }\n .cart-stage { position: relative; height: 470px; }\n .cart-price-sticker { top: 1%; right: 6%; padding: 0.7rem 0.9rem; }\n .cart-selection { position: relative; top: auto; right: auto; width: min(88%, 400px); margin: 1rem auto 0.5rem; padding: 1.2rem 1.4rem; transform: rotate(-2deg); }\n .cart-selection p { min-height: 3.3em; }\n .cart-selection h3 { margin: 0.4rem 0; }\n .cart-sticker-mark { margin-top: 0.6rem; padding-top: 0.5rem; }\n .cart-shot-sticker { bottom: 16px; left: 8%; padding: 0.55rem 1rem; }\n .cart-shot-sticker strong { font-size: 1.15rem; }\n .cart-shot-sticker > span { font-size: 0.6rem; }')
s=s.replace('.cart-cup-image { transform: none; transition: none; }', '.cart-cup-image, .cart-cup-image.active { transform: none; transition: none; animation: none; }')
s=s.replace('.cart-extra { text-align: center; margin: 1.25rem auto 0; padding: 1rem; font-size: 0.875rem; color: var(--text-muted); }\n.cart-extra strong { color: var(--ink); font-weight: 500; margin-left: 0.4rem; white-space: nowrap; }','')
p.write_text(s,encoding='utf-8')
