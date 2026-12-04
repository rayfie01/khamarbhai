# Khamar bhAi landing motion

The original film is [khamar-bhai-one-seed.mp4](../motion/khamar-bhai-one-seed.mp4). The website evaluates the original Canvas drawings and scene functions at the requested film time. The video is a production reference. The website downloads a responsive opening poster and animation code.

The visual idea is one harvest changing hands. The seed grows into a sprout, the horizon opens onto Bangladesh’s producers, and the tomato carries the eye into the wooden crate. The crate is the recurring object through trade, district delivery and the family table. The family’s plate receives the tomato that the viewer followed from the field.

## Reference analysis

The 38-second 16:9 master is H.264 at 1920 × 1080 and 30 fps. Reviewed one decoded image at every integer second from 0 through 37 and 35 additional stills at match cuts, dissolves, source transitions and object landings. The installed FFmpeg skill requires FFmpeg and ffprobe 6.1 or newer. The available paired binaries were 4.4 and 5.1 and the download host failed DNS resolution, so the inspection captures were extracted by timestamp from the original MP4 in Chromium. Reference captures and browser QA remain under the ignored `.qa/` tree.

The crop rows, soil edge and window establish camera scale. The center of attention travels from the upper-right seed downward to the soil, then upward with the shoot. Field depth increases during the pullback. The field gives way to a shallow timber plane and a lit crate, then to an overhead country outline. The arrival restores a low table plane and warm window light. The left side of the master is the typography lane. The lower-right is reserved for marketplace entry. The site puts the text low in the portrait frame and adjusts the artwork crop to keep the principal objects visible.

## Scene and object timing

Film time is in seconds. The authored drawing paths are unchanged except for the landing-specific staging listed below.

| Film time | Carrier and action | Camera, layering and lighting |
| --- | --- | --- |
| 0–0.28 | Seed floats with a small deterministic roll. | Forest and ink atmosphere. Warm amber highlight outlines the seed. |
| 0.28–3.74 | Seed moves from (763, 242) toward (779, 531). It scales from 1.9× to 0.57× and rotates from about −29° to 15°. | The soil cross-section rises from y=681 to y=476. Drawn dust rises near contact between 3.02 and 4.35. |
| 3.65–7.96 | Root segments trace outward below the seed with staggered growth. Stem traces from 5.04 to 7.36. Leaves unfold at 5.94, 6.35 and 6.71. | The dark cutaway preserves the left type zone. The plant takes over from the seed as the brightest object. |
| 7.35–9.88 | The seed fades while the stalk stays dominant, then passes to a mature rice stalk. | Soil dissolves into converging crop rows and a rising horizon. Cool green shifts through warm dawn light. |
| 9.58–15.60 | The field reveals a pond, rice, fish, poultry, milk and livestock. Producer elements enter 10.05–11.83. Seeds, fingerlings, chick and feed stagger in from 12.00–13.45. | The same horizon persists through the 0.85-second producer handoff. Local illustration layers settle into the field. |
| 14.26–18.78 | Tomato appears at the rice patch and arcs into its slot. The crate rises 15.19–16.65. Greens, aubergine, a second tomato and egg enter with staggered arcs. Their settles are 17.94, 18.15, 18.36 and 18.78. | At 15.60 ± 0.425 the field fades to green timber. The crate is now the stabilizing object. |
| 18.49–20.84 | Filled crate moves from (785, 482) at 1.43× to (797, 475) at 1.13×. | The 20.00 ± 0.40 handoff introduces subtle contour lines while preserving the timber and crate. |
| 20.12–23.37 | Demand dots enter individually, arc toward two groups, then merge around the crate. Two small harvested bundles appear at 21.89 and fold in by 23.13. | Green and harvest-gold demand dots stay subordinate to the shared crate. |
| 22.85–24.93 | A tomato inspection lens moves into view. Its checkmark draws at 23.47–24.02. For the landing, the lens is lifted above the crate to clear the editorial copy. | The restrained inspection area remains a film prop. The HTML explains illustrative quality and fraud checks. |
| 23.44–26.16 | Three color-coded price tags separate with staggered position and value reveals. | The tags sit beside the crate. Their on-art numerals are illustrative. |
| 24.60–27.04 | The motion-only waveform contracts above the listing. Bangla text resolves 25.07–25.51 with a small tomato. | Wave and lettering use separate y positions. The user sees live HTML explaining how Bangla voice listing would work. |
| 25.93–27.66 | Hero crate scales logarithmically from 1.13× to 0.16× and aligns to the destination point. | The flat map emerges at 26.36–27.50 as the commerce scene dissolves at 26.70 ± 0.425. Its national outline is from the Natural Earth data bundled with the film. |
| 27.20–32.28 | Producers, district collection depots and the destination hub reveal in order. Small crates travel along curved producer-to-hub paths. Branches to three homes appear just before 30.00. Direct pickup takes the dashed bicycle branch from 30.78 to 32.08. The main crate enters the first doorstep around 31.41. | Map layers stay oriented right of the desktop copy. The landing reads the branch alternatives in HTML. |
| 32.28–32.89 | A website-only reprise extends the moment. Seed, chick, fish and feed move out from the same delivery crate. They return on reverse scroll. | A softly graded source overlay sits between the trackable crate and the delivery scenery. The CTA stays independent. |
| 32.34–34.13 | Hero crate travels from doorway (990, 294, 0.24×) to the family's table (799, 520, 0.94×), with the intermediate framing (866, 430, 0.77×) at 33.07. | The map fades 32.48–32.91. Around 33.00 ± 0.205 the room comes forward. Gold dusk and timber warm the stage. |
| 34.28–38.00 | One tomato arcs out of the crate and settles onto the plate by 36.00. The hand and second tomato complete the table setting. The crate drifts into a gentle hold. | The curtain, window and family shapes stay soft behind the harvest. The final heading and CTA both remain on screen. |

## Website timing and access

Each chapter gets a native scrolling runway measured in multiples of the stable small viewport height. The entire cinematic track uses 11.47 viewport heights of travel and one pinned viewport. The travel is recalculated when the viewport changes. The browser scroll offset is the only live input. A passive listener schedules finite requestAnimationFrame interpolation with a 61 ms time constant and a finite settle threshold. Once the target is reached, rendering stops. Reverse scrolling samples the same track in reverse. There is no wheel interception, snap controller, independent ambient clock or video playback in the experience.

| HTML beat | Film range | Viewport travel |
| --- | --- | ---: |
| Every harvest has a story | 0–4.20 | 0.95 |
| Every harvest begins with something smaller | 4.20–9.93 | 1.06 |
| They grow what sustains us | 9.93–15.60 | 1.00 |
| The journey is not always fair | 15.60–18.70 | 0.90 |
| What if we brought them closer? | 18.70–20.20 | 0.87 |
| Intelligent group buying | 20.20–22.84 | 0.92 |
| Quality and fraud checks | 22.84–23.94 | 0.79 |
| Delivery-aware price recommendations | 23.94–25.12 | 0.86 |
| Bangla voice listing | 25.12–26.70 | 0.81 |
| Bringing Bangladesh closer | 26.70–32.28 | 1.20 |
| Beyond the harvest | 32.28–32.89 | 0.93 |
| From the first seed to the family table | 32.89–38.00 | 1.18 |

Live HTML fades in over the first 17% and out over the last 16% of its span, with about two thirds held stable. Its vertical offset goes from +17 px through 0 to −15 px. The opening is fully readable on load and the finale holds at the end. Just one paragraph is visually and semantically active during motion. The system reduced-motion preference and initialization failures keep all chapters visible in document flow. The responsive WebP preload provides the opening still in both layouts. Desktop artwork fills the stage edge to edge. The portrait camera varies horizontally around the shared focal points, extends the background into the viewport and reserves its lower reading zone for the copy.

The marketplace entry is a real HTML submit button in a fixed foreground form outside the sticky stage. It works before the animation loads and without JavaScript. It opens the static /explore role page, with exactly two primary links, Seller and Buyer. Product, checkout, seller, mediator and administrator views continue to use their existing client-side flow. The web experience contains no recorder, backend, AI runtime or integration. The Playwright recording is a local development artifact only.

## Verification of the static build

- The production build and lint completed successfully. The existing route suite passed 27 route-and-viewport checks along with Buyer entry, district options and division filtering, manual seller listing, basket pricing and mediator actions.
- Chromium at 1440 × 900 and mobile-emulated 390 × 844 verified twelve HTML reveals, a stationary stage, forward and reverse scrubbing, and an unchanged playhead after scrolling stopped. Touch input was exercised on mobile and the Page Down key on desktop.
- The fixed CTA had the same bounding rectangle and passed foreground hit-testing throughout the sampled timeline. Actual submissions from five positions per viewport reached role selection. Reduced-motion and JavaScript-disabled checks verified readable chapters and working marketplace access.
- Captured twelve chapter stills, eleven transition stills, opening and end at both sizes. Reviewed the forward-and-reverse recordings as adjacent-frame strips, including seven desktop timestamps from supplemental seeks. The initial desktop recording has a short compositor resize before it reaches full frame. The live opening still showed the intended full-size composition. Physical mobile hardware and a public deployment were outside this verification.

