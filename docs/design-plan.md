# WORKUP UI design plan

The UI direction follows the construction-worker product brief and applies the frontend-design and UI-UX Pro Max guidance.

## Design system search and review

The UI Pro Max design-system search returned a general industrial gray/orange palette with Inter headings and Playfair Display body copy. That search result did not fit the explicit Toss Product Sans request or the need to compare job conditions quickly. The home page override records the product-specific choice: site pine, chalk, lime signal, and a single sans family. The searchable database was also used for component guidance on mobile navigation, search/no-results states, filter wrapping, form labels, keyboard access, and responsive behavior.

## Visual system

- Pine `#173B35`: navigation, primary action, trusted employer cues.
- Chalk `#F5F6F1`: overall page surface.
- White `#FFFFFF`: job details and reading surfaces.
- Signal `#D6ED71`: current openings and positive status.
- Ink `#172521`; muted text `#66736D`; caution rust `#B95F39`.
- Toss Product Sans: application typeface, with the regular and bold WOFF2 Korean glyph subsets stored locally; system sans fallback.
- Four-pixel base rhythm; larger section intervals at 16, 24, and 32 pixels.

## Page structure

Desktop: navigation rail → central job/community feed → compact local context rail. Mobile: one-column feed, searchable jobs, wrapping trade filters, and four destination tabs pinned above the safe area. Job cards keep employer, source verification, worksite, pay unit, dates, gathering time, and application action in a predictable order.

## Interaction baseline

Search filters the local sample listing as the user types. Trade filters update without a submit step. Saving a job, expressing interest, and publishing a community post all produce visible feedback. The composer supports Escape and focus return. Empty results explain the next action. Mobile tap targets stay generous; keyboard focus remains visible; non-essential movement respects reduced-motion settings.

## Prototype limits

Current listings, people, weather, and community counts are illustrative local data. Auth, persistent storage, real employer verification, messaging, and real-time weather are not connected yet. WORKUP remains a working brand because of the name collision identified in the planning deck.
