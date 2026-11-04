# KopTum visual cohesion — approved implementation

Scope: user authorized priorities 1–3: unify visual system, strengthen hero composition, connect existing sections. Use current assets/content. Preserve interactive cart, navbar, themes, responsive and reduced-motion behavior.

Direction: warm kedai editorial. Large KopTum wordmark leads the hero; supporting name/tagline and direct menu CTA have clear secondary hierarchy. A static mustard ribbon bridges the dark opening into the cream cart. Numbered chapter labels and a shared content gutter/spacing/type scale connect menu, about, documentary and visit sections. Warm cream, mustard and dark coffee retain the existing identity. No fictional locations or history are needed.

Implementation:
- [x] Update hero hierarchy and add secondary price/scroll cues; keep the existing scroll sequence.
- [x] Add shared CSS tokens and composition rules; apply chapter labels and static section ribbon. Preserve the approved full-width navbar and circular original logo.
- [x] Give the about/story/visit flow distinct but related layouts and concise copy.
- [x] Build/lint and Playwright desktop/mobile, light/dark, CTA navigation, cart selection, menu modal and reduced-motion checks. Inspect screenshots.

Files: app/design-system.css; app/layout.tsx; app/page.tsx; app/components/{SequenceScroll,BentoSection,AboutSection,DocumentarySection,CtaSection}.tsx.

Validation: final build and lint passed. Playwright inspected 1440x900, 1024x768, 768x1024, 390x844, 320x568 and 844x390; no horizontal overflow observed. Hero title/button stay below navbar and above footer cues. CTA reaches menu at ~88px offset. Existing touch-swipe, rapid choices, keyboard and navbar focus regression checks pass. Modal scroll lock, Escape and direct section URLs preserved. Reduced-motion CSS verified with matchMedia true and computed opacity 1. Light/dark hero and section screenshots inspected. No dummy business data was needed. This is local browser validation, not physical-device or field performance verification.
