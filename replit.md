# Prince Legacy Decor

An installable PWA and Expo mobile shopping app for Prince Legacy Decor, the nine-piece Division IV dog-home collection.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the shared Express API
- `pnpm --filter @workspace/prince-legacy-pwa run dev` — run the installable storefront
- `pnpm --filter @workspace/prince-legacy-mobile run dev` — run the Expo mobile app
- `pnpm run typecheck` — typecheck all workspace packages
- `pnpm run build` — typecheck and build workspace packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/scripts run seed:prince-legacy-decor` — seed the Stripe test-mode products and prices; this script refuses live-mode keys

Required environment: `DATABASE_URL`, the connected Stripe integration, and `REPLIT_DOMAINS` for the managed webhook. Checkout also requires `PRINCE_LEGACY_SHIPPING_RATE_ID` and `PRINCE_LEGACY_SHIPPING_COUNTRIES`. Keep checkout disabled until the user confirms shipping settings; do not use the previously suggested $9.99 rate without approval. `PRINCE_LEGACY_PWA_ORIGIN` can override the checkout return origin after the web domain is connected.

## Stack

- pnpm workspaces, Node.js 24, TypeScript
- API: Express 5, PostgreSQL, Drizzle ORM
- API contracts: OpenAPI, Orval, generated Zod schemas and React Query hooks
- Web: React, Vite, Tailwind CSS, installable PWA
- Mobile: Expo Router, React Native, AsyncStorage
- Payments: Stripe-hosted Checkout and `stripe-replit-sync`

## Where things live

- `artifacts/prince-legacy-pwa/` — storefront and PWA install files
- `artifacts/prince-legacy-mobile/` — separate Expo app
- `artifacts/api-server/` — catalog, checkout, status, and Stripe webhook routes
- `lib/api-spec/openapi.yaml` — source of truth for the shared API
- `lib/prince-legacy-catalog/` — approved product names, prices, copy, and image filenames
- `scripts/src/seed-prince-legacy-decor.ts` — guarded Stripe test-catalog seed

## Architecture decisions

- Both apps read prices from the shared API; they do not define independent checkout prices.
- The API only creates Checkout sessions from active Stripe Price IDs that match the approved catalog prices.
- Card entry stays on Stripe-hosted Checkout. The mobile app opens that secure page in the system browser.
- The PWA service worker caches the app shell and local images, never `/api/` responses.
- Keep `stripe-replit-sync` external to the API bundle so its SQL migration files remain available at runtime.

## Product

Division IV is Prince Legacy Decor, with nine approved fountains, bowls, feeders, beds, and home accents. Division V is “Coming Soon.” The mobile and web apps share the same limestone, forest-green, and gold visual identity and feature Prince in a Stretch Luxe-inspired look.

## User preferences

- Keep the mobile app and PWA as separate apps.
- The proposed $9.99 shipping amount was not approved; the current policy is included shipping for U.S. orders.
- The domain `sparkleandstretch.org` was found parked. Do not describe either app as live there until the domain is connected and publishing is approved.
- Shipping is included for U.S. orders, listed prices include tax, and the stated policy is 30-day exchanges with no refunds except where required by law.

## Gotchas

- Checkout intentionally stays disabled until a Stripe shipping rate ID and allowed country list are configured.
- Product imagery is illustrative concept photography. Confirm actual product specifications, materials, availability, and replace images before accepting real orders.
- Stripe product seeding is restricted to Stripe test mode; never remove that guard or run live charges as part of catalog setup.

## Pointers

- See `.local/skills/pnpm-workspace/SKILL.md` for workspace structure and package boundaries.
- See `.local/skills/expo/SKILL.md` for Expo workflow and publishing guidance.
