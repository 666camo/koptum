# Website audit — 2026-11-04

Method: live Playwright MCP against http://localhost:3001, viewport widths 1440, 768, 390, 320; height 900, plus 390x844. Read-only website review; no application changes.

## Confirmed issues

1. Fullscreen menu keyboard/scroll handling (high). Open menu, press Escape: menu stays open. Tab through navigation: focus reaches the hero CTA, radio controls and story link behind the overlay. Mouse wheel still scrolls the document behind the menu. Navbar.tsx has no Escape/focus containment/scroll lock. Fix as one interaction: contain focus, close via Escape with focus restoration, prevent background scrolling.
2. Direct section URLs reset to top (medium). Visiting /#bento at all four widths yields scrollY=0 and menu top=3600 on a 900px viewport. page.tsx unconditionally scrolls window and Lenis to zero on mount. Honor initial hash and scroll restoration rather than overriding them.
3. Hero delays menu access (design priority). Hero is 400vh: 3376px at 390x844. The only hero link has opacity 0 on entry; menu is reachable through hamburger but there is no visible initial direct CTA. Consider visible Menu CTA from first screen and shorter mobile sequence.
4. Story mobile readability (design priority). At 320px the two columns leave roughly 130px for body text. Sentences wrap into many short lines and documentary photos are narrow. Use stacked photo/text layout at narrow widths, retaining reversible reveal.
5. Visit CTA lacks precise locations (content gap). It advertises eight locations but links only to Instagram. Add verified location names and directions when supplied; do not guess business addresses.
6. Sequence transfer remains substantial (performance opportunity). All 192 sequence requests completed during local initial observation. Progressive loading unblocks content but still downloads the entire animation. Existing optimized assets total about 8.27 MB. Consider loading frames by current/nearby progress or a lower-resolution mobile set. No real-network timing score claimed.

## Passed

- All four flavor selections and matching names, at 1440/768/390/320.
- No runtime page errors or broken loaded images observed; no horizontal page overflow.
- Theme remains selected after refresh.
- Navbar hides after theme click + downward scroll and returns on upward scroll.
- Menu navigation to Pilihan rasa closes the overlay and brings the section into view.
- Reduced-motion reload requests only the hero poster.
- Existing prior swipe/keyboard checks are documented separately; not counted as newly rerun here.

## Evidence

Screenshots in .playwright-mcp/: audit-desktop-top.png, audit-mobile-top.png, audit-story-320.png, audit-story-390.png, audit-mobile-cart.png, audit-mobile-cta.png.

Limits: local Chrome browser with viewport emulation, not physical mobile hardware or public deployment. External Instagram availability was not tested. No Lighthouse score or field performance claim.

## Resolution — issues 1 and 2

Implemented fullscreen navigation as a modal region with inert page content, Tab/Shift+Tab containment, Escape handling, focus return, native scroll locking and Lenis stop/start. The menu itself can scroll on short screens. Section navigation closes the menu, updates the fragment and focuses the destination. Removed the unconditional reset to the top on mount; native fragment navigation and history restoration are preserved.

Verified with live Playwright MCP after production build: 1440/390/320px widths; direct /#bento lands at 88px from viewport top; 15 Tab presses stay within the modal; background scrollY unchanged under wheel input; Escape closes and restores hamburger focus; #about navigation and reload preserve destination. At 844x390, the menu scrolls 160px while background remains at 1472px. At 320x568, menu stays usable. Navigation to #cerita and browser Back restore the appropriate fragment/position. No runtime errors observed. Final build and lint pass without warnings.

## Resolution — issues 3 and 4

Added an initial Lihat menu CTA and kept the final scene CTA. Invisible hero CTA scenes now use visibility:hidden so they are not keyboard targets. Mobile/tablet hero (up to 768px) is 250svh rather than 400vh; progress uses the actual sticky canvas height. At up to 600px, all story rows use full-width text followed by a larger 4:5 photo; body text is 16px and responsive image sizing matches the new layout.

Verified after final production build with Playwright MCP at 1440x900, 768x900, 390x844 and 320x568: initial CTA is visible inside the viewport and reaches #bento at the expected 88px offset. Hero measures 2110px on 390x844 (previously 3376px). All three mobile story rows stack without overlap or horizontal overflow; desktop/tablet retain two columns. Final hero CTA still appears and works; inactive CTA is excluded from accessible link lookup. Story reveal reverses correctly (opacity ~0.19 -> 1 -> ~0.20 -> 1) and reduced-motion produces full opacity. No runtime errors observed. Build and lint passed. Mobile hero and story screenshots inspected.
