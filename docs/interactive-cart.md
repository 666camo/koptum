# Interactive cart prototype

Implemented priorities 1-2: separate illustrated counter and four transparent cups in public/cart, native radio menu in app/components/BentoSection.tsx, responsive composition in app/globals.css. Default choice Matcha. Click/tap or native radio arrow-key navigation selects flavor, updates cup, active outline, live selection heading and ambient accent. Short crossfade respects reduced-motion CSS.

Generated assets derive from approved close-up concept exec-b19417a8-cb33-4af1-aab1-4da572a81797.png. Four cup illustrations are placeholders, not photography or verified recipes. No prices or ingredients inferred. Counter and cups generated separately with ImageGen; WebP optimization retains alpha. Combined published assets approximately 469 KB. Original generated PNGs preserved in Codex generated_images/01a19da8-53c3-7471-8b2d-51805d617366.

Validation: npm run build and npm run lint pass. Playwright checked all four selections, selected cup image decoding, keyboard wraparound, desktop 1440px and mobile 390/320px, no document overflow or page errors; screenshots in .playwright-mcp/cart-*.png including dark theme.

Pending later stages: elaborate transitions/swipe, scroll storytelling and page order, hero 192-frame loading optimization, final product photography and verified location/menu data. Current preview localhost:3001 (check running service each session).

## Stage 3: animated variant selection
Cup opacity and transform transitions, stagger-free persistent image layers, crossfading ambient color layers, and animated selected heading now accompany selection. The cup supports horizontal pointer swipes (40px minimum, horizontal intent required), keyboard Left/Right, and native radio selection. Pointer cancellation clears the gesture. Native vertical scrolling and pinch zoom remain allowed through touch-action. Reduced-motion disables cup displacement transitions and title entrance animation.

No new animation dependency or timer queue added. Later work remains page flow/scroll storytelling and hero loading optimization.
