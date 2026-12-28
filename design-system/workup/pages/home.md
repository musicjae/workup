# WORKUP home — product-specific direction

This page override refines the generated WORKUP master. The UI Pro Max data search returned a generic slate/orange palette and an editorial serif pairing. That direction conflicts with the requested Toss Product Sans and an at-a-glance shift-work product, so the product brief takes precedence.

## Design plan

- **Audience and task:** Korean construction workers checking tomorrow's verified jobs and practical peer conversations between shifts, often on a phone.
- **Palette:** White `#FFFFFF` holds the reading feed against a light neutral canvas `#F3F2EF`; dark ink `#1D2226` anchors headings and detail; deep mineral blue `#28566B` marks primary actions; ochre `#C78A4A` is a small WORKUP signature/status accent; gray `#5E666D` and fine separators support secondary information.
- **Type:** Toss Product Sans, locally stored webfont subsets from the official Toss CDN, is used for Korean, Latin, and numbers. System sans is the fallback. One family keeps job conditions consistent; weight and size establish hierarchy.
- **Layout:** Desktop uses a steady left navigation rail, a 640px community-first feed, and a 300px context rail. Job search and listings follow posts. Mobile collapses to one community-first feed and a four-item bottom navigation with safe-area padding. Job location, pay, dates, and shift details remain in a stable order.
- **Principles:** Conditions before decoration. Posts and jobs share a continuous reading surface with fine separators, not floating cards. Verified-source cues stay beside the employer. Community posts use real trade language. Controls have touch-sized hit areas, clear empty states, responsive pressed/focus feedback, and visible keyboard focus. Hover styling is limited to hover-capable devices.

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

The memorable detail is the compact WORKUP mark and direct field-specific information. Containers are reserved for meaningful grouped tasks; no decorative gradient, oversized color panel, or repeated entrance animation.

## Component decisions from UI Pro Max

- Keep the mobile bottom navigation to four destinations and preserve browser history behavior.
- Wrap trade filters when space gets tight; never clip labels.
- Provide a useful no-results message and an obvious way to broaden the search.
- Use visible labels for forms, explicit accessible names for icon-only buttons, a skip link, and a complete keyboard path.
- Use low-motion state changes; respect reduced-motion preferences.
