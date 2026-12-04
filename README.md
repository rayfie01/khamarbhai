# Khamar bhAi — খামার ভাই

Static frontend prototype for the Aethermind preliminary round. All identities, prices, stock, verification, inspections, orders, analytics and AI results are illustrative. No recording, real transactions, authentication, external runtime APIs or business services.

## What remains incomplete

The landing page uses original code-rendered illustrations from the Take One film. Its responsive framing and reading intervals adapt the film for a full-screen scroll story. See the [landing motion specification](docs/landing-motion.md).

Buyer checkout is a single-product presentation basket; adding a different product replaces its contents. Tomato delivery is demonstrated for Narsingdi → Dhaka. Other products have direct-pickup checkout previews, without claimed delivery coverage. There is no persistent order or listing system; refresh resets local state. The seller form’s confirmation does not modify the fixture catalogue. Product evidence is most detailed for tomatoes; other products have simpler fictional evidence summaries. Storefront IDs currently correspond to each producer’s product ID.

Several seller/admin views share an illustrative batch workspace; full financial period reporting, complaints/refund lifecycle, account settings, ratings, galleries, comprehensive filters and bilingual localization remain incomplete. Account and order routes share the tracking presentation; cart/checkout share the costing interface. Collective routes include an illustrative Dhanmondi offer and locally announced farmer offers. Buyers choose their reservation quantity. Each group closes at its deadline and confirms at or above its minimum. The demo can simulate the deadline immediately. Group announcements and reservations reset on reload. Mediator collection/delivery confirmations are local, independent examples. These compromises were chosen during implementation without a separate approval checkpoint and are not claims of completed commercial functionality.

## Local preview

Node 20.9+ required.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For the static production preview:

```sh
npm run build
npm run preview
```

Open http://localhost:3107. The preview serves only files from `out/`. No environment variables are required. Vercel runs `npm run build` and serves the static `out/` directory as configured in `vercel.json`. Other static hosts can publish the same directory with directory-index support.

## Page inventory

- `/`: editorial harvest story, four innovations, delivery network, mediator opportunities and honestly planned agricultural inputs; persistent Enter Marketplace action.
- `/explore`: exactly Seller and Buyer. Seller enters `/seller`; Buyer enters `/marketplace`.
- `/marketplace`, `/marketplace/category/[category]`: collective purchasing first, 10 owned listings across all eight divisions, all 64 district filters, division/category/text/price filtering.
- `/product/[id]`, `/producer/[id]`: listing details and individual fictional storefronts for each of 10 fixture IDs.
- `/collective`, `/collective/dhanmondi`: predefined group visualization, join/leave, per-home delivery and disclosed costs.
- `/cart`, `/checkout`: quantity, 5% fee, fulfillment comparison and simulated confirmation. For 5 kg tomatoes: individual home delivery ৳310, collective home delivery ৳265, producer pickup ৳210. Illustrative retail comparison ৳325.
- `/account`, `/account/orders`, `/account/orders/KB-ORDER-001`: shared fictional order tracking.
- `/seller`, `/seller/listings`, `/seller/listings/new`, `/seller/pricing`, `/seller/demand`, `/seller/orders`, `/seller/earnings`: producer portal, manual/simulated Bangla listing, editable fields, predefined quality review, pricing and workspace sections.
- `/mediator`, `/mediator/collections`, `/mediator/deliveries`, `/mediator/earnings`: district workspace, weight/condition confirmation, individual doorstep delivery states, service earnings and example expenses.
- `/admin`: verification, suspicious listings, disputes and illustrative analytics.
- `/demo`, `/match`, `/impact`: supplementary guided scenes, static producer discovery and intended impact. Matching and pickup are supporting capabilities, not headline innovations.

Legacy hash links still work. Static paths are enumerated in `src/app/[...path]/page.tsx`; no API routes or server actions exist. `generateStaticParams` is build-time path enumeration, not a business service.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
# Start the production preview before browser checks:
npm test
npm run test:routes
npm run test:checkout
```

Browser scripts use installed Microsoft Edge through Playwright. See `docs/qa.md` for actual checks and limitations. Browser screenshots/videos stay ignored in `.qa/`; reference captures stay ignored in `.reanimate/`. Tests require the browser and preview to share an accessible localhost context.

## Architecture and provenance

Next.js static export, React, TypeScript, Tailwind CSS, Lucide React. Manrope and Hind Siliguri fonts are bundled locally through Fontsource under their package font licenses. Exact dependency versions are recorded in `package-lock.json`. Development tools: Playwright, ESLint, Prettier, Python for source transformations. Built with OpenAI Codex assistance; no paid media generation was used.

`src/data/fixtures.ts` separates fictional catalogue/geography from presentation. `Features.tsx` contains reusable frontend feature demonstrations; `Logistics.tsx` contains mediator presentation state; `Art.tsx` contains original SVG artwork. The page controller still contains substantial layout and illustrative copy and would benefit from further component extraction.

The landscape and produce artwork consists of original, AI-assisted, code-rendered illustrations. The `motion/` directory contains the editable film source, assets, storyboard, and rendered film. The landing page renders the reusable scene objects in the browser. MIT covers original project code and dependencies retain their own licenses.

Project records include `AGENTS.md`, `docs/skills-audit.md`, `docs/motion.md`, `docs/plan.md`, `docs/design-system.md`, `docs/motion-audit.md`, and `docs/competition-compliance.md`.

## Separate Aethermind video pitch

The submission film was produced separately from the deployed prototype using Take One, OpenAI Codex, JavaScript Canvas, Playwright and Chromium for frontend screen capture, FFmpeg and FFprobe for encoding and verification, and Python for the original instrumental score. The working cut uses local Microsoft SAPI synthetic narration. Film illustrations created with AI are labeled on screen. The production used Tangail harvest footage by ZahidTushar (CC BY-SA 4.0), United Nations Goal 2 artwork, and Natural Earth national boundary data. The video credits and source notes accompany the separate film. The pitch's proposed 15% fee is separate from the frontend's illustrative 5% checkout fixture.
