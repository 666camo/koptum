# Hero loading

The page renders immediately with a high-priority poster. The canvas no longer gates the rest of the website behind a 192-frame preloader.

- Source JPEGs remain in `public/sequence` (11,331,576 bytes).
- WebP frames in `public/sequence-webp` use width 1280 and quality 55 (8,267,138 bytes, 27% smaller).
- The loader requests the first frame, then uses four workers. Sparse keyframes load before intermediate frames.
- Missing frames fall back to the nearest loaded frame. New arrivals invalidate the canvas so a stationary scroll position can recover.
- Failed or stalled requests do not block the page; each worker advances after a 15-second timeout.
- Reduced-motion users receive only the poster. Changing that preference stops the active loader.
- Canvas pixel ratio is capped at 2.

Verified with a production build and local Chrome Playwright: delayed frames, four pending requests, all-frame failure, reduced-motion downloads, desktop/mobile layouts (1440/390/320), flavor selection, keyboard controls, dark theme, story reveals, and touch gestures. Lint and build passed.

This is local browser validation, not a real-device or deployed-network performance measurement. Normal-motion sessions still download the full sequence progressively.
