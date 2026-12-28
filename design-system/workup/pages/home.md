# WORKUP home — product-specific direction

This page override refines the generated WORKUP master. The UI Pro Max data search returned a generic slate/orange palette and an editorial serif pairing. That direction conflicts with the requested Toss Product Sans and an at-a-glance shift-work product, so the product brief takes precedence.

## Design plan

- **Audience and task:** Korean construction workers checking tomorrow's verified jobs and practical peer conversations between shifts, often on a phone.
- **Palette:** Site Pine `#173B35` anchors navigation and high-trust actions; Chalk `#F5F6F1` is the page ground; White `#FFFFFF` holds job details; Signal Lime `#D6ED71` marks a current, actionable state; Ink `#172521` and Slate `#66736D` maintain text contrast; Caution Rust `#B95F39` is reserved for a specific warning.
- **Type:** Toss Product Sans, locally stored webfont subsets from the official Toss CDN, is used for Korean, Latin, and numbers. System sans is the fallback. One family keeps job conditions consistent; weight and size establish hierarchy.
- **Layout:** Desktop uses a steady left navigation rail, a 640px work feed, and a 300px context rail. Mobile collapses to a single feed and a four-item bottom navigation with safe-area padding. Job location, pay, dates, and shift details remain in a stable order.
- **Principles:** Conditions before decoration. Verified-source cues stay beside the employer. Community posts use real trade language. Controls have touch-sized hit areas, clear empty states, and visible keyboard focus.

```text
Desktop
┌──────────────┬────────────────────────────────────┬──────────────┐
│ Workup       │ Today's work + search              │ Weather      │
│ Explore      │ Trade filters                      │ Verified     │
│ Jobs         │ Job: pay / place / dates / apply    │ Teammates    │
│ Community    │ Job: pay / place / dates / apply    │ Conditions   │
│ Profile      │ Peer conversations                 │              │
└──────────────┴────────────────────────────────────┴──────────────┘

Mobile
┌──────────────────────────────────┐
│ Workup / location / notifications│
│ Today's work                     │
│ Search                           │
│ Trade filters                    │
│ Job card                         │
│ Job card                         │
│ Site conversations               │
├──────────────────────────────────┤
│ Explore    Jobs    Community Save│
└──────────────────────────────────┘
```

The memorable detail is the thin survey-line motif in the WORKUP mark and the sharp lime signal on live/verified information. Cards are reserved for actual grouped tasks and data; no decorative gradient, generic hero illustration, or repeated entrance animation.

## Component decisions from UI Pro Max

- Keep the mobile bottom navigation to four destinations and preserve browser history behavior.
- Wrap trade filters when space gets tight; never clip labels.
- Provide a useful no-results message and an obvious way to broaden the search.
- Use visible labels for forms, explicit accessible names for icon-only buttons, a skip link, and a complete keyboard path.
- Use low-motion state changes; respect reduced-motion preferences.
