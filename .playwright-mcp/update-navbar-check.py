from pathlib import Path
p=Path('.playwright-mcp/check-navbar.cjs');s=p.read_text().replace('assert(box.x>0&&box.y>0&&box.width<width);','assert(box.x===0&&box.y===0&&box.width===width);assert.equal(await p.locator(".navbar-logo-badge img").evaluate(e=>getComputedStyle(e).objectFit),"contain");').replace('floating bounds','full-width bounds');p.write_text(s)
