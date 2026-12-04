# Motion audit — incomplete fidelity verification

| Reference ID | Implementation | Evidence | Status / deviation |
|---|---|---|---|
| R01 | Skippable 1.8 second brand entry | .qa recordings; .reanimate/jaguar/*/intro.png | Original adaptation; exact entry trajectory not matched |
| R02 | Large editorial title and full-scale harvest scene | .qa/*-home.png vs reference home.png | Layout reviewed; motion timing/easing comparison not measured |
| R03 | SVG perspective inspection with pointer and arrow keys | harvest section | Implemented; not full object rotation, reference drag not measured |
| R04 | Dark showcase to cream feature narrative | home full-page screenshots vs scroll-1.png | Qualitative large-scale composition; no pinned carryover |
| R05 | Predefined collective group scenario | .qa/*-groups.png | Original reinterpretation, calendar motion not reproduced |
| R06 | Menu and product/profile dialog | local interaction tests / screenshots | Implemented, reference menu motion unmeasured |

No timing-error, mean-mismatch, or easing-match number is available. These are **not passed fidelity checks**. Reference and implementation recordings are WebM, stored only in ignored directories. Browser checks capture reduced-motion screenshots for deterministic layout, therefore those screenshots do not validate motion. Actual implementation recordings also need an unreduced-motion audit. CSS limits motion to transforms/opacity except progress-width interpolation; no WebGL cost, no runtime API calls.

Remaining work: extract full frame filmstrips and contact sheets; inspect every interaction and autonomous pause; complete per-element tracking, exact timestamps and driver classification; capture equivalent clone trajectories and compare timing/easing. Recorded viewport scrolling and reverse-scrolling provide partial evidence, not exhaustive reference analysis.

Reviewed reference contact sheets: .reanimate/jaguar/desktop/contact-sheet.png and mobile/contact-sheet.png. Qualitative side-by-side: .qa/reference-comparison.png. These capture entry, hero, showcase, specification, calendar, team, partners and footer states; they are not a frame-exact filmstrip.

## Continuation observations

New role panels use CSS icon rotation, small vertical hover travel and desktop column expansion; mobile stacks choices. Navigation uses a short opacity/translation entrance, disabled for reduced motion. New story scenes use the existing IntersectionObserver entrance, not footage-synchronized typography. The persistent marketplace action is static. No new reference-timing, easing-family or frame-rate fidelity result is asserted. Latest responsive screenshots are `.qa/routes-*`; screenshots are layout evidence, not proof of animation fidelity.

Normal-motion capture completed with 22 desktop/mobile story stills and WebM recordings in `.qa/motion-latest`. Contact sheet visually reviewed. Captured motion has not been numerically matched to reference or exhaustively scrubbed.
