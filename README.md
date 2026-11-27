# ลานดอกบัวแห่งศรัทธา

Frontend prototype for a mobile-first Thai Buddhist community platform.

## Run locally

```bash
npm install
npm run dev
```

Dependencies have been installed and verified in the development environment. The production build, lint checks, project validation, and dependency audit have passed. Lighthouse has not been run yet.

## Routes

- `/` - merit feed and main actions
- `/lotus` - lotus offering and payment flow
- `/siamsee` - animated fortune-stick experience
- `/prayers` - prayer wall
- `/traditions` - Thai tradition events
- `/admin` - management dashboard

## Product documentation

- [Product requirements](./product-spec.md)
- [Design system](./design-system.md)
- [API specification](./openapi.yaml)

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Cloudflare D1/R2/Workers-ready architecture
