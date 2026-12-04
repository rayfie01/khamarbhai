# Khamar bhAi | খামার ভাই

**One seed. One harvest. One connected Bangladesh.**

A 38-second silent motion foundation for a scroll-driven landing experience. The visual style is an illustrated agricultural diorama with shaded cut-paper forms, timber grain and landscape depth. The wooden crate and its front tomato carry the harvest into commerce, across Bangladesh and onto the family table.

## Storyboard

| Scene | Time | Main action | Shared visual |
| --- | --- | --- | --- |
| 1. Seed | 00:00.000–00:04.200 | One lit seed descends into a cutaway of fertile soil. Fine dirt rises at the point of contact. | The same seed body remains visible below the surface. |
| 2. Growth | 00:04.200–00:10.000 | Roots extend down and sideways. A shoot rises and unfurls. The view opens into a delta field. | The sprout gives way to a mature stem among rows. |
| 3. Producers | 00:10.000–00:15.600 | Rice, fish ponds, poultry, milk and livestock occupy the same rural landscape. Seeds, fingerlings, a chick and feed appear in the foreground. | A tomato emerges from the field into the harvest. |
| 4. Harvest | 00:15.600–00:20.000 | Leafy greens, aubergine, eggs and tomatoes settle into a slatted crate. | The wooden crate stays in the picture as the landscape recedes. |
| 5. Commerce | 00:20.000–00:26.700 | Nearby demand points form groups around the crate. A lens suggests visual quality screening, three example price tags split the cost into producer, handling and delivery, and a waveform resolves into টাটকা টমেটো (fresh tomatoes). | The crate moves into the national route diagram. |
| 6. Bangladesh | 00:26.700–00:33.000 | Producer points feed local collection depots, then one destination mediator. Doorstep branches split the load. A dashed bicycle route goes directly to the producer. | The crate on the first doorstep branch grows into the foreground of the family table. |
| 7. Family table | 00:33.000–00:38.000 | The crate arrives at a table with rice, fish, eggs and vegetables in warm dusk light. The front tomato moves from the crate onto a plate. | The shared produce gives the opening seed its payoff. |

The visual storyboard accompanies this document. The stills are representative frames. The boundaries above mark narrative beats, with sub-second transition handles on either side. The silent export has no embedded controls, paragraphs, narration or audio track.

## Art direction

| Role | Value |
| --- | --- |
| Forest green | `#174D32` |
| Harvest green | `#A6D98B` |
| Warm cream | `#F8F5EC` |
| Harvest gold | `#E9B44C` |
| Deep ink | `#17251C` |

Light moves from cool green to dawn gold and finally amber window light. Shadow, grain, subtle camera moves and layered foregrounds establish depth. The animated illustrations and figures are AI-generated from code. The Bangladesh boundary and the Bangla typeface are sourced assets.

## Motion handoff

- `film.mjs` exports `renderFilm(context, seconds)`, `DURATION`, `scenes` and the crate's `heroKeys`. `timeline.mjs` contains scene ranges and the recommended overlay rectangles. To scrub a future canvas, call `renderFilm(context, scrollProgress * DURATION)`. The caller controls the canvas and playback.
- The design coordinates are 1280 × 720. The renderer scales both axes to the backing canvas. Use a 16:9 canvas and keep the full composition when preserving overlay areas. A cover crop or a portrait recompose needs its own placements.
- The left typography area is x 70–405 and y 116–366. The marketplace area is x 963–1249 and y 601–702. These coordinates are advisory for 16:9. The landscape and domestic table carry background detail into the edges.
- Layer order is environment, local objects, tracked hero, grade, texture and provenance. `nature.mjs` and `commerce.mjs` hold the scene functions. `assets/objects.mjs` exports independent seed, leaf, rice, tomato, aubergine, fish, egg, jug, hen, cow, feed sack, house, depot and crate drawings. `assets/world.mjs` owns environments. `assets/stills/` carries transparent stills of the reusable forms.
- Quintic easing gives the long moves a gentle acceleration and stop. Root and stem paths use reveal lengths. The crate interpolates position and logarithmic scale across one continuous track. Grain and geometric variation are seeded. The timeline does not consult a clock. The standalone preview uses its clock only to choose which timestamp to draw.
- The embedded English provenance disclosure identifies the AI-generated art. The illustrative label covers commerce and logistics. Price components, demand locations, quality screening and routes are staged examples. The voice waveform and Bangla listing are animated shapes and prewritten text. No microphone, speech recognition, input collection, marketplace integration or services are involved.

## Sources and reproducibility

- Bangladesh boundary sourced from Natural Earth's public-domain 1:50m Admin 0 country dataset, file revision `9d99f26dc470fcdbd08b062c813005acbdf73ccb`. Only Bangladesh geometry is bundled. [Upstream file](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson)
- District-route staging and river marks are illustrative. The national perimeter includes mapped islands. The source is generalized for a country-scale view.
- Hind Siliguri is bundled under the SIL Open Font License. See `assets/LICENSE`.
- All other visuals were generated by the assistant as editable vector paths and layered Canvas code. No image/video generation service, stock footage or paid asset was used.
- From the project root, `node motion/render.mjs export` renders 1,140 frames with Chromium/Playwright and encodes with FFmpeg and libx264. Set `CHROME_PATH` or `FFMPEG_PATH` when the defaults differ. `node motion/render.mjs stills` creates beat frames inside the ignored `.qa/film` folder. `node motion/render.mjs assets` exports the isolated art at 512 × 512.
- For interactive source preview, serve this folder with a local static server, such as `python -m http.server 8091 --bind 127.0.0.1 --directory motion`, and open `http://127.0.0.1:8091/film.html`. The exported MP4 is also playable in any compatible local player.



## Review of the exported cut

The exported H.264 file decoded to 1,140 complete frames, 1920 × 1080, 30 fps, 38.000 seconds with one video stream and no audio stream. All frames went through sequential thumbnail and neighbor-difference checks. Full-size beat stills and 12-frame transition strips were checked. The browser also played the actual MP4 and stepped through the review controls. Fifteen out-of-order times reproduced identical pixel values on a fixed software Canvas backend. These checks cover the 16:9 motion source and export.

The first independent visual review asked for an earlier seed drop, a clearer payoff for demand grouping, clean separation between the waveform and Bangla title, and stronger crate continuity at the household transition. The revision advanced the descent, showed grouped produce bundles, held clean Bangla text, and faded the map before the room fully opened. The final independent review scored the film 8/10 overall (hook 8, readability 8, sampled motion 8, variety 9, composition 8, illustrative disclosure 9). At small sizes, the final reviewer still found the farm inputs and central route hub visually dense.

Open `review.html` beside the MP4 for a local player with single-frame stepping and a timecode tool.
