# Product Specification — ลานดอกบัวแห่งศรัทธา

This document is the source of truth for business requirements, product scope, and user-facing behavior.

## Product identity

ลานดอกบัวแห่งศรัทธา is a Thai Buddhist-inspired digital community for making merit, offering lotus flowers, sharing prayers, discovering Thai traditions, drawing fortune sticks, and supporting participating temples.

The experience should feel peaceful, trustworthy, culturally respectful, and welcoming—not like a generic SaaS product.

## Target users

- Age range: 20–65.
- Primary device: mobile (approximately 80%); desktop approximately 20%.
- Users include working adults, older adults, families, Thai Buddhist communities, and festival participants.
- Design and content must be understandable to people with a broad range of digital literacy.

## Business goals

### Primary

1. Grow online lotus offerings.
2. Enable trusted merit donations.

### Secondary

1. Support transparent sponsorship placements.
2. Build temple partnerships.
3. Offer optional premium activities without pressuring users or trivializing religious practice.

### Success measures

- Completed offerings and payment conversion.
- Donation volume and repeat participation.
- Active temple partnerships and sponsor campaign performance.
- Approved prayer participation and community support actions.
- User trust, accessibility, and successful mobile task completion.

## Product scope

### V1 capabilities

- Thai-first responsive web experience.
- Account access using Google login and email login.
- Lotus offering with quantities of 1, 9, 19, and 99 flowers.
- PromptPay QR payment and offering history.
- Public merit activity timeline.
- Prayer wall with moderation.
- Fortune-stick experience and merit suggestions.
- Thai tradition/event listings managed by administrators.
- Non-intrusive sponsorship placements.
- Role-protected admin tools for offerings, payments, fortune sticks, users, prayers, sponsors, events, and analytics.

### Future-ready payment providers

Keep the payment-provider boundary extensible for SCB Payment Gateway, Opn Payments, and 2C2P. Do not couple offering records to one provider's response format.

### Out of scope unless separately approved

- In-app wallet.
- Physical temple booking.
- Public live streaming.
- Gamification that trivializes religious practice.

## Functional requirements

### Lotus offering

1. The user can select 1, 9, 19, or 99 lotus flowers.
2. The system shows the selection and exact amount before payment.
3. The server creates the payment request and provider-backed PromptPay QR.
4. The user can see pending, paid, failed, or expired status.
5. Only a verified server-side provider callback or trusted server verification can mark payment paid.
6. Successful offerings are recorded in the user's history and can create a public activity when visibility rules permit.
7. Repeated callbacks and retries must not create duplicate successful payments or offerings.

### Merit activity feed

- Display public, approved merit actions such as lotus offerings, donations, and fortune draws.
- Show only the minimum identity information needed; support privacy-friendly display names.
- Support pagination or incremental loading.
- Clearly label sponsor content; never make ads look like user merit activities.

### Prayer wall

- Signed-in users can submit a prayer of up to 180 characters.
- New prayers enter a pending moderation state and are not public until approved.
- Moderators can approve or reject prayers; rejected content should have a clear, respectful reason when shown to its author.
- Community members can send support to approved prayers.
- Include abuse reporting and moderation/audit capability.
- Prevent empty submissions and enforce limits on the server as well as in the UI.

### Fortune sticks (เซียมซี)

- The user starts a draw after being invited to set an intention.
- The experience reveals one stick number with meaning, advice, and an optional merit suggestion.
- Results must come from the configured fortune-stick catalog and be recorded for history/analytics.
- Fortune guidance is informational and must not make guaranteed claims about health, money, or life outcomes.

### Thai traditions and events

- Feature Songkran water blessing, Loy Krathong, Buddhist Lent, Kathina, and Visakha Bucha.
- Administrators can create, edit, publish, and archive event information.
- Event pages show accurate dates, description, participation instructions, and availability/status.

### Sponsorship

- Supported placements: hero banner, activity-feed banner, and desktop sidebar banner.
- Placements must be non-intrusive, clearly identified as sponsored, and responsive.
- Admins can manage sponsor details, creative, destination, schedule, and status.
- Do not serve expired or unpublished campaigns.

### Administration

- Manage offerings and payment status/history.
- Manage fortune-stick catalog.
- Manage users and roles.
- Moderate prayers.
- Manage sponsors and ad placements.
- Manage tradition events.
- View analytics and audit logs.
- Every privileged operation must enforce authorization on the server and create an audit record where applicable.

## Core user journeys

### Offer lotus flowers

Home → select quantity → review amount → create QR → scan and pay → wait for verification → confirmation → history/activity.

If payment is pending or verification fails, preserve the checkout context, explain the state, and allow safe retry. Never present an unverified payment as successful.

### Post a prayer

Open prayer wall → write up to 180 characters → submit → pending moderation → approval/rejection → approved prayer appears publicly.

### Draw a fortune stick

Open fortune page → set intention → start draw → reveal result → read meaning/advice → optionally follow a merit suggestion.

### Join a tradition

Open tradition listing → view event → read date and instructions → participate in the supported activity.

## Information architecture and routes

```text
/
/lotus
/lotus/history
/siamsee
/prayers
/traditions
/events/[slug]
/account
/admin
/admin/offerings
/admin/payments
/admin/prayers
/admin/sticks
/admin/users
/admin/sponsors
/admin/events
/admin/analytics
```

## Business rules and trust

- Payment amounts are calculated and validated by the server, not trusted from the browser.
- Payment initiation must be idempotent; webhook signatures and replay protection are required.
- Do not store card or bank credentials.
- Keep private prayer drafts, account data, and payment details out of public activity content.
- Restrict admin/moderator capabilities by role and verify access on every protected server route.
- Maintain audit history for payment changes, moderation decisions, role changes, and event/sponsor administration.
- Provide clear privacy and consent messaging for public display of names and activities.

## Non-functional requirements

- Mobile-first and responsive.
- WCAG 2.2 AA accessibility target.
- Light and dark appearance, respecting device preference.
- PWA support.
- SEO-friendly public pages.
- Fast initial rendering and optimized assets.
- Responsive access across current desktop, tablet, and mobile devices, including current stable Chrome, Edge, Firefox, and Safari on supported operating systems.
- Lighthouse targets: Performance >90, Accessibility >95, Best Practices >95, SEO >95.
- Prefer Cloudflare Workers, D1, and R2 for backend, database, and object storage.
- Authentication: Google and email login.

## Verification before release

- Verify primary user journeys on mobile and desktop.
- Verify contrast, keyboard use, semantic structure, and screen-reader labels.
- Verify empty, loading, error, success, and payment-pending/expired states.
- Verify PromptPay generation, payment verification, idempotency, and webhook replay protection.
- Verify admin/moderator authorization and audit logging.
- Verify prayer moderation and reporting.
- Test at 320px, 375px, 390px, 768px, and 1440px.
- Verify supported browser/device combinations, touch and keyboard interaction, portrait and landscape layouts, and mobile safe-area behavior.
- Run build, lint, focused tests, and Lighthouse checks before release.

## Related specifications

- Visual tokens and component guidance: `design-system.md`
- API contract: `openapi.yaml`
- D1 schema: `migrations/0001_initial.sql`
