# WORKUP UI design plan

The UI direction follows the construction-worker product brief and applies the frontend-design and UI-UX Pro Max guidance.

## Design system search and review

The UI Pro Max design-system search returned a general industrial gray/orange palette with Inter headings and Playfair Display body copy. That search result did not fit the explicit Toss Product Sans request or the need to compare job conditions quickly. We keep Toss Product Sans and use the search's component guidance for mobile navigation, search/no-results states, filter wrapping, form labels, keyboard access, and responsive behavior.

## LinkedIn pattern review and WORKUP direction

The first prototype used pine backgrounds, lime highlights, rust badges, rounded job cards, tinted avatars, several nested information panels, and a decorative weather treatment at once. That makes each region look like its own component demo. The hierarchy competes with itself, job rows lose continuity, and the overall surface reads as a generic SaaS dashboard. The issue is not simply “too much green”; it is too many independent visual containers and accent colors for one reading task.

LinkedIn’s public product guidance describes the homepage as a feed for updates and sharing, with search spanning people, jobs, companies, and posts. Its engineering design notes emphasize shared semantic tokens, consistent reusable components, optional feed modules, and responsive behavior. WORKUP applies those principles to construction work: a consistent feed rhythm, neutral reading surfaces, a small semantic color set, clear search and filters, and details that are specific to field work. This is a design pattern reference, not a pixel copy of LinkedIn.

The updated treatment gives the social feed priority on desktop and mobile: community posts lead the main column, with job search and listings directly below. Clicking the WORKUP mark returns to this feed. The reading area is one clear white surface against a light neutral canvas; posts and jobs use continuous rows divided by hairlines. The weather module is plain information; decorative rings, large tinted panels, and category-colored tiles are removed. WORKUP uses a deep mineral blue `#28566B` with a small ochre `#C78A4A` mark, distinguishing it from LinkedIn’s brighter blue while retaining white/ink contrast. Primary actions are text-and-icon controls rather than filled boxes. Touch layouts suppress hover-only states and show a clear pressed state.

## Visual system

- Canvas `#F3F2EF`, reading surface `#FFFFFF`, text `#1D2226`, muted text `#5E666D`, and separators `#E0E3E6`.
- Deep mineral blue `#28566B` is the primary action and selected-state color, anchored by white surfaces and dark ink. A restrained ochre `#C78A4A` belongs to the WORKUP mark and genuine status highlights. Avoid broad color fills.
- Feed rows rely on alignment, type scale, spacing, and separators. Use an outlined or filled container only when it establishes a meaningful interaction boundary.
- Toss Product Sans: application typeface, with regular and bold WOFF2 Korean glyph subsets stored locally; system sans fallback.
- Semantic CSS tokens use action, surface, text, and status roles instead of tying component styles to a color name. Four-pixel base rhythm; larger section intervals at 16, 24, and 32 pixels. Controls use consistent compact radii; profile avatars remain circular.

## Page structure

Desktop: navigation rail → community feed → job search/list → compact local context rail. Mobile: one-column community-first feed followed by searchable jobs, horizontally scrollable trade filters, and four destination tabs pinned above the safe area. Job rows keep employer, source verification, worksite, pay unit, dates, gathering time, and application action in a predictable order.

## Interaction baseline

Search filters the local sample listing as the user types. Trade filters update without a submit step. Saving a job, expressing interest, and publishing a community post all produce visible feedback. The composer supports Escape and focus return. Empty results explain the next action. Mobile tap targets stay generous; keyboard focus remains visible; non-essential movement respects reduced-motion settings.

## Prototype limits

Current listings, people, weather, and community counts are illustrative local data. Auth, persistent storage, real employer verification, messaging, and real-time weather are not connected yet. WORKUP remains a working brand because of the name collision identified in the planning deck.
