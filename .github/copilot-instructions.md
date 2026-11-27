# Project Identity

**ลานดอกบัวแห่งศรัทธา** is a peaceful, modern Thai Buddhist-inspired community platform for lotus offerings, merit activities, prayers, fortune sticks, Thai traditions, and donations.

Before making product or UI changes, consult `product-spec.md` for business requirements and `design-system.md` for visual tokens and component rules. Treat these as the respective sources of truth.

## Product and Design Principles

- Never generate generic SaaS UI or dashboard-style public experiences.
- Always follow the established design system: lotus, temple architecture, warm candlelight, white marble, gold accents, cream, lotus pink, and temple green.
- Avoid purple-blue gradients, crypto aesthetics, and generic startup templates.
- Design mobile-first; assume most users access the platform on a phone, including older adults.
- Use Thai as the primary language for user-facing content. Keep language respectful, clear, and culturally appropriate.
- Treat accessibility as a requirement: semantic HTML, keyboard support, visible focus, sufficient contrast, readable type, and reduced-motion support.
- Treat performance as a requirement: keep pages lightweight, optimize assets, and avoid unnecessary client-side JavaScript.
- Prefer Cloudflare-native architecture, including Workers, D1, and R2, when implementing backend features.

## Before Implementation

- Verify the relevant user journey and mobile layouts before changing behavior or UI.
- Check loading, empty, error, and success states for affected flows.
- For payment changes, verify the full QR/payment status flow and never imply payment success without server-side confirmation.
- For admin changes, verify authorization and audit requirements.
- Review accessibility, security, and performance implications.
- Follow existing project patterns and make focused changes; run relevant lint, validation, and build checks after implementation.
