# Project Implementation Notes

This file contains technical planning notes only.

- Product identity, scope, business goals, and behavior requirements: `product-spec.md`
- Colors, typography, spacing, and component guidance: `design-system.md`
- API contract: `openapi.yaml`
- Database schema: `migrations/0001_initial.sql`

## Architecture

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS.
- Backend: Cloudflare Workers.
- Database: Cloudflare D1.
- Object storage: Cloudflare R2.
- Authentication: Google login and email login.
- Payments: PromptPay QR with a provider abstraction for future gateways.

## Data relationships

```text
users 1--* offerings
offerings 1--1 payments
users 1--* prayers
users 1--* fortune_logs
fortune_sticks 1--* fortune_logs
users 1--* audit_logs
sponsors 1--* ads
```

## Current application structure

```text
src/app/
  page.tsx
  lotus/
  siamsee/
  prayers/
  traditions/
  admin/
src/components/
migrations/
scripts/
public/
openapi.yaml
```

## Delivery sequence

1. Maintain the frontend shell and design tokens.
2. Complete interactive public journeys and responsive states.
3. Add authentication and D1 data access.
4. Integrate PromptPay creation, verification, and signed callbacks.
5. Add prayer moderation and live activity updates.
6. Add Worker APIs and R2 asset handling.
7. Complete PWA, SEO, and accessibility requirements.
8. Verify mobile layouts, performance, and Lighthouse targets.

## Release checks

- Build, lint, focused tests, and database migration validation pass.
- Test primary journeys at 320px, 375px, 390px, 768px, and 1440px.
- Verify WCAG 2.2 AA contrast, keyboard access, semantic structure, and reduced motion.
- Verify empty, loading, error, success, and payment-pending/expired states.
- Verify payment idempotency, callback signatures, and replay protection.
- Verify server-side role checks and audit events for privileged operations.
- Run Lighthouse checks against the targets in `product-spec.md`.
