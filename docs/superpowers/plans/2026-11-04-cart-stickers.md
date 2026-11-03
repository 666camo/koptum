# Cart sticker design and implementation plan

> For agentic workers: execute inline using superpowers:executing-plans.

Goal: Apply the approved kedai sticker direction to the existing interactive cart.
Architecture: Keep native radio selection and pointer/keyboard handlers. Use existing images, CSS perspective transforms and Motion text/shadow transitions. No new dependencies.
Tech stack: Next 16, React, Motion, CSS.
Spec: Approved chat direction on 2026-11-04: cream flavor card beside cup, static Rp10.000 sticker, red-brick EXTRA SHOT +Rp1.000 / shot sticker on cart front, gentle directional cup rotation. Mobile card goes below the cart so controls remain usable.

Constraints: Exact existing descriptions and prices from user poster; no constant floating; reduced-motion disables movement; dark theme retains readable cream/red stickers; no changes to hero or navigation.
Review focus: rapid flavor changes, reverse swipe, 320px layout, keyboard selection, reduced-motion preference.

- [x] Update BentoSection.tsx: move flavor information into scene, add static price and extra-shot stickers, track change direction, animate cup and shadow.
- [x] Update globals.css: desktop composition and mobile stage/card layout, readable sticker styling, perspective entry/exit and reduced-motion overrides.
- [x] Verify build/lint; Playwright all flavors, descriptions/prices, rapid selection, touch swipe, keyboard and reduced-motion at desktop and mobile widths. Inspect screenshots in both themes.

Execution notes: Work is in the user's existing folder. The user's approval authorizes implementation without a second design approval.

Verification: npm run build and npm run lint passed. Playwright checks passed at 1440, 1024, 768, 390 and 320 pixels for all flavors, source descriptions, fixed price, perspective transitions, reduced-motion and no overflow/runtime errors. Existing swipe/rapid selection/keyboard checks passed at 1440 and 390. Light/dark screenshots inspected. Read-only independent code review found no actionable issues. Browser verification is local Chrome; physical mobile hardware was not tested.
