# Design System — ลานดอกบัวแห่งศรัทธา

This is the source of truth for visual tokens and reusable UI patterns. Keep implementation and documentation aligned.

## Design direction

- Peaceful, elegant, modern Thai minimalism inspired by lotus flowers, temple architecture, gold leaf, white marble, and warm candlelight.
- Avoid generic SaaS layouts, purple-blue gradients, crypto aesthetics, and startup templates.
- Keep public community pages warm and devotional. Admin tools may be information-dense but must retain the same palette and visual language.
- Prefer Thai copy, familiar words, and respectful, non-coercive language.

## Color tokens

| Token | Value | Intended use |
|---|---|---|
| `gold` | `#D4AF37` | Small highlights, selected states, decorative accents |
| `gold-dark` | `#9D7A1F` | Gold text and accents that need stronger contrast |
| `cream` | `#F7F3EA` | Soft surfaces and warm neutral fills |
| `lotus` | `#F6D6D6` | Lotus/pink illustration and gentle accents |
| `temple` | `#5F7A61` | Primary actions and positive community actions |
| `ink` | `#2D2D2D` | Main text |
| `canvas` | `#FFFDF8` | Main light-mode background |
| `muted` | `#757168` | Secondary text |
| `line` | `#E9E2D3` | Borders and separators |

Use the CSS custom properties in `src/app/globals.css` instead of scattering duplicate hex values. Gold is an accent, not the default surface or body-text color. Check text/background pairs for WCAG AA contrast; adjust foreground shades when needed rather than weakening contrast.

### Dark mode

Respect `prefers-color-scheme: dark`. Use warm charcoal/near-black surfaces with warm off-white text; retain gold and temple green as accents. Avoid pure black backgrounds and preserve readable borders, focus indicators, and control states.

## Typography

- Thai-first sans-serif body stack: `"Sarabun", "Noto Sans Thai", "Segoe UI", sans-serif`.
- Use a restrained serif stack for devotional display headings: `Georgia, "Noto Serif Thai", serif`.
- Body copy: 14–16px on mobile, 16px where space allows.
- Page titles: 30px on mobile, approximately 36px on desktop.
- Hero display: approximately 34px on mobile and 44px on desktop.
- Metadata should generally be at least 12px; avoid using small text for essential instructions.
- Use comfortable Thai line-height and short, plain-language labels.
- Fonts should have reliable system fallbacks; do not block rendering on remote font downloads.

## Spacing and layout

Use a 4px base unit and favor this spacing rhythm:

`4, 8, 12, 16, 20, 24, 28, 32, 44, 48, 64px`

- Mobile page gutters: 14–16px.
- Desktop page gutters: 24px.
- Main content max width: about 1180px; focused forms/content: about 920px.
- Common card padding: 16–24px.
- Use generous whitespace around primary actions and important devotional content.
- Public mobile navigation reserves space for the fixed bottom bar and device safe area.

## Shape, borders, and elevation

- Small controls: 10–14px radius.
- Cards: 16–24px radius.
- Hero surfaces: up to 28px radius on desktop; reduce on mobile.
- Use warm, low-contrast borders and subtle shadows; avoid heavy elevation and excessive nested cards.
- Keep touch targets at least 44×44px where practical.

## Components

### Buttons and links

- Primary action: temple-green solid fill, white text, clear Thai verb, visible focus state.
- Secondary action: neutral/cream surface with a visible warm border.
- Text links: use a sufficiently contrasted gold-dark or temple-green treatment and a clear hover/focus state.
- Disabled controls must look disabled and expose the native disabled state.
- Do not use color alone to communicate status.

### Navigation

- Mobile: fixed bottom navigation with five clear destinations, icon plus Thai label, active state, and safe-area padding.
- Desktop: compact top navigation with a visible active indicator.
- Use semantic navigation landmarks and descriptive accessible names.

### Cards and feeds

- Use warm canvas/cream surfaces, restrained borders, and a clear content hierarchy.
- Merit/activity entries should show the activity, relative time, and only the personal information needed.
- Label sponsored content clearly and place it naturally without imitating community posts.
- Prayer cards must display respectfully and support moderation status without exposing unapproved content publicly.

### Forms and selection controls

- Associate each field with a visible label or accessible name.
- Show validation beside the affected field in plain Thai.
- Use clear selected, unselected, disabled, loading, and error states.
- Make quantity selection keyboard-operable and announce the selected quantity.
- Show character limits and remaining/used counts for bounded text input.

### Payment and confirmation

- Show the amount and recipient/context before payment.
- Clearly distinguish waiting, verified success, failure, and expired states.
- A visual QR placeholder is for prototype use only; production must render a provider-generated PromptPay payload.
- Never show a success state before server-side payment verification.

### Empty, loading, and error states

- Empty states should be calm and explain the next useful action.
- Loading states should preserve layout and announce progress when it matters.
- Errors should be explicit, actionable, and non-blaming; do not silently fail.
- Respect reduced-motion preferences for decorative animations.

## Responsive behavior

- Design and verify at 320px, 375px, and 390px mobile widths before desktop.
- Collapse multi-column content into a readable single column on mobile.
- Keep controls and Thai labels from clipping or overlapping at narrow widths.
- Test tablet and desktop layouts at approximately 768px and 1440px.
- Support touch, mouse, and keyboard input without making essential interactions dependent on hover.
- Verify current stable Chrome, Edge, Firefox, and Safari on their supported desktop and mobile operating systems before release.
- Avoid browser-specific features without a graceful fallback; test safe-area insets, viewport sizing, and sticky navigation on mobile browsers.

## Accessibility

- Use semantic HTML, logical heading order, landmarks, and native controls.
- Support keyboard navigation and a clearly visible `:focus-visible` indicator.
- Meet WCAG 2.2 AA contrast for text and meaningful controls.
- Provide accessible names for icon-only controls; hide decorative icons from assistive technology.
- Ensure screen-reader announcements for async status changes and validation errors.
- Honor `prefers-reduced-motion`.
- Do not rely solely on color, animation, or emoji to convey meaning.

## Implementation source

Current global tokens and shared styling live in `src/app/globals.css`; shared shell and lotus illustration live in `src/components/`. Update this document when the design system intentionally changes.
