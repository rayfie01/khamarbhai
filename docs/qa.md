# Verification — 4 December 2026

## Type checking

`npm run typecheck` passed during implementation. The latest production build also passed TypeScript validation.

## Lint

`npm run lint` passed after the component and static route changes.

## Static production build

`npm run build` passed, exporting the requested route families into `out/`. The local static preview is available on port 3107. No hosted deployment is claimed.

## Buyer and presentation interaction suite

`npm test` passed: ten legacy view entry points at 1440×900, 1280×800, 768×1024 and 390×844; document overflow checks; no browser page errors; tomato basket, direct-pickup total, simulated order confirmation, simulated voice confirmation, group join/leave and all 14 guided scenes. Results are in ignored `.qa/results.json`.

## Static route and responsive suite

`node scripts/routes-test.mjs` passed 27 route/viewport combinations at 1440, 768 and 390 pixels wide. It tests direct route loads, HTTP 200, document overflow, Seller/Buyer entry, ten catalogue products, 64 district options, division filtering, manual listing confirmation, non-tomato pickup checkout, collection confirmation, individual delivery confirmation, four headline innovations and the future-input story heading. Results are in ignored `.qa/routes-results.json`. Route test screenshots use `.qa/routes-*`.

## Checkout and keyboard checks

`node scripts/final-check.mjs` passed category filtering, 2 kg tomato totals of ৳84 direct pickup / ৳139 collective home delivery / ৳184 individual home delivery; modal/menu Shift+Tab containment and Escape dismissal; map label sizing; mobile overflow. The fixture expansion initially failed an outdated Dairy count assertion (one expected versus two actual); the assertion was updated and the suite passed. For 5 kg the corresponding totals are ৳210/৳265/৳310.

## Visual review

Inspected the current desktop role-selection screenshot, full mobile marketplace screenshot and mobile hero. Typography is readable at the reviewed sizes; no document overflow or overlapping card content was seen in those captures. This is not a claim of full-size inspection of every screen. Original SVG assets remain an acknowledged visual limitation relative to the requested cinematic photography/video.

`node scripts/story-qa.mjs` completed, producing 22 chapter stills and desktop/mobile normal-motion recordings. The contact sheet and the mobile future-input chapter were inspected. Element screenshots initially included sticky-header capture artifacts; the script was revised to capture viewport frames instead, and section anchor offsets were added. Captures and recordings remain ignored under `.qa/`. Capture creation alone does not verify frame timing, smoothness or equivalence to the reference.

## Competition source check

Searched src for fetch, axios, server actions, NextRequest, database providers, microphone/recording/speech APIs, Stripe and environment-variable access: no matches. Verified static export configuration, ignored QA/reference folders and MIT license. This is a local source audit, not independent certification of competition rules, repository dates or public submission eligibility.

## Environment failures and remaining gaps

Sandboxed Edge startup failed; a browser launched outside the sandbox initially could not reach the sandboxed preview. Restarting the static preview in the same accessible context resolved those infrastructure failures. Browser suites subsequently passed.

No numerical reference-motion comparison, complete frame-by-frame scrub, measured frame-time benchmark, full screen-reader/contrast audit, physical touch-device test, Safari/Firefox test, complete bilingual audit, hosted deployment check or repository creation-date verification was performed. Local UI state does not constitute real transactions or operational delivery services.
