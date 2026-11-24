# Hero loading

The page renders immediately with a high-priority poster.

- The 238 source JPEGs are in `sequence/`. The browser loads the 1280 px wide WebP copies in `public/sequence-webp/`, encoded at quality 55.
- Run `node .playwright-mcp/optimize-sequence.cjs` to regenerate the WebP copies. If the frame count changes, update `TOTAL_FRAMES` in `app/components/SequenceScroll.tsx` and remove any obsolete WebP copies.
- The loader requests the first frame, then uses four workers. Sparse keyframes load before intermediate frames.
- Missing frames fall back to the nearest loaded frame. New arrivals invalidate the canvas so a stationary scroll position can recover.
- Failed or stalled requests do not block the page; each worker advances after a 15-second timeout.
- The poster uses the first frame by default. Reduced-motion users receive only the final frame, which shows the product. Switching to reduced motion stops the active loader.
- Canvas pixel ratio is capped at 2.

Verified with a production build and local Chrome Playwright: delayed frames, four pending requests, all-frame failure, reduced-motion downloads, desktop/mobile layouts (1440/390/320), flavor selection, keyboard controls, dark theme, story reveals, and touch gestures. Lint and build passed.

This is local browser validation, not a real-device or deployed-network performance measurement. Normal-motion sessions still download the full sequence progressively.
