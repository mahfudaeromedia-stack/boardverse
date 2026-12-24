# Boardverse — HISTORY

## v0.1.0 — JOB 01 Foundation (22 December 2026)
**Status:** development baseline; not production release. Browser acceptance pending.

### Setup / GitHub Codespaces
1. Extract the source ZIP and put the contents of the boardverse folder at the repository root.
2. Open a GitHub Codespace. Use Node 24 and npm.
3. Run `npm ci`, then `npm run dev`. Open the forwarded Vite port (normally 5173).
4. Run `npm test` and `npm run build`. Build output is `dist/`; deploy it to a static web host at the domain root. The bundled dist is included for convenience.
5. Offline service worker is active only in production builds served over HTTPS or localhost. No native APK is included. The PWA cache is experimental, not device-certified.

### Scope
- TypeScript shared immutable game state, actions, board definitions, dice and validation.
- Three game modules: Ludo classic, Snakes & Ladders classic, Property Empire basic economic prototype.
- Royal Kingdom, Jungle Expedition, Indonesia plus six additional theme definitions. Theme packs currently use palette/environment variations, not unique production-grade character/art kits. Lobby uses original generated artwork; preview artwork is a shared panorama.
- Canvas 2D and genuine Three.js WebGL 3D renderers share state/coordinates. Procedural assets are placeholders; camera orbit/zoom/pan, view switch, reset, selection. 3D scene is reconstructed after actions with camera state retained.
- Local multiplayer and basic AI, dice animation, sound effect, match history, local IndexedDB saving.
- Ludo: enter on six, six bonus, third-six penalty, valid moves, safe tile, capture, exact finish, victory.
- Snakes: 100 cells; eight snakes and eight ladders; no chaining; one die and bonus six, exact finish.
- Property: original 40-slot prototype, 20 property tiles, two dice, bonus on 12, minimum 0/1/2 cycles before purchase, 200 CR cycle income, simple rent and tax, hub income. Prices provisional. No complete economy/winner logic; Chance, Community Fund, detention, market, mortgage, auctions, building, bankruptcy planned JOB 03.
- No online multiplayer, profiles, friends, rankings, theme downloads, complete bilingual UI, advanced AI, full physics or native wrappers in JOB 01.

### Acceptance checks
- Automated engine tests and production TypeScript/Vite build.
- Browser test attempt blocked in development execution environment: local Chromium binary unavailable and dev server network-interface inspection limited. UI and WebGL runtime still need acceptance on Codespaces/target devices.
- Manual checks: lobby on phone/desktop, enter each game, roll/select, switch 2D/3D without changing state, pan/zoom, return/reopen saved match, verify offline cache after first online launch, inspect no overlap and camera fit. Property demo is not a completed match.
- No visual-regression baseline accepted yet. User-approved illustrated art direction remains the target, not a claim of production asset fidelity.

### Roadmap (approved direction)
JOB 02 v0.3.0 full Ludo and Ular Tangga, production theme art and configurable rules.
JOB 03 v0.5.0 full Property Empire Basic/Advanced/Custom, complete economy and thematic catalogs.
JOB 04 v0.8.0 authoritative multi-room server, persistence, online features.
JOB 05 v1.0.0 performance, security, device acceptance and packaging.

### Backlog
Chess, Checkers, Halma, Reversi, Congklak, Backgammon, Domino, Connect Four, Tic-Tac-Toe, Battleship, Surakarta, Go, Nine Men's Morris and additional theme packs.

### Engineering contract
One owner per rule/component; no forbidden CSS overrides; no unrelated changes or regressions. One HISTORY.md. Initial full source, subsequent delta-only delivery.

## v0.1.1 — JOB 01 corrective delta (22 December 2026)
**Status:** prior visual acceptance rejected; corrected build submitted for re-test, not accepted.
- Action presentation separated from game rules. Dice reveal, per-square motion, snake/ladder traversal, final result hold, then next turn. Lock all game actions while movement runs; AI uses same presentation. Ludo reveals dice before piece selection and animates selected pieces; Property moves around the perimeter before purchase.
- Dice tray identifies acting player, roll total and movement event; current turn remains separate. Visible Start zone for Snakes. Board tile number plates remain readable over paths. 3D scene retained during animation and camera view changes.
- Original illustrated environments for Royal Kingdom, Jungle Expedition and Indonesia; responsive board-centered gameplay, compact setup preview, themed swatches for those three environments. Remaining six theme art kits and production-level board/landmark models are still pending. Existing lobby art retained.
- No rules changed; Property remains the JOB 01 economy prototype. Single HISTORY file; delta overlay at repository root, restart dev server and reload. No dependency changes.
- Verification: original 14 engine tests plus 5 new turn-presentation tests; TypeScript/Vite build. Live target-device visual and interaction acceptance still required.

## v0.1.2 — JOB 01 Rebuild / integrated asset and motion evaluation (22 December 2026)
**Status:** evaluation build, not final visual acceptance. v0.1.0 and v0.1.1 rejected by Owner. Do not advance JOB 02 before real gameplay and art acceptance.
- Runtime sources and all new production-format assets in one root-overlay delta. No .blend files, standalone asset proof package, render previews, node_modules or dist in the delta. Cumulative source delta from v0.1.0, also overlays existing v0.1.1; check build label REBUILD · 0.1.2, run npm test/build/dev.
- Original geometry: Jungle scene (100 tiles, existing 8 snakes + 8 ladders) exported without demo pieces or dice, batched by material into 39 mesh nodes from 788 original proof nodes. Shared pawn, oak and palm models; Royal castle; four Indonesia-inspired landmark models. GLB scene loading integrated. 2D top view and 3D perspective use the same WebGL scene; explicit Canvas fallback if WebGL fails. Remaining six theme art packs remain prototypes. Royal/Property board surfaces remain procedural Canvas materials; city-specific tile artwork and full production material/environment detail not yet complete.
- The game stage no longer pastes a generated environment behind the board. Original wooden/ parchment material textures, larger board region, independent mobile world art, physical six-face animated dice and actor/result tray. Lobby panorama retained; no full design screenshot reused as a gameplay board.
- Animation clock caps elapsed time per visible frame. Step duration 390 ms plus 95 ms pause, curved snake/ladder traversal 1800 ms, roll reveal and result holds. Motion writes directly to mounted renderer rather than re-rendering React every frame. AI and human use same dispatch. Controls/AI blocked until model loading completes. Original rules preserved; start presentation placed on authored off-board platform. Camera remains stable within scene between 2D/3D.
- Tests: 22 automated checks, including game rules, action sequence, frame clock, off-board start and actual Three GLTFLoader parsing of all nine runtime GLBs. Vite production compile passes. Asset loading/performance and visuals NOT tested in live browser because local Chromium installation lacks executable. Need Codespaces visual + motion acceptance; no claim that approved concept is fully matched. Property Advanced/Basic complete economic rules are still JOB 03 scope.

## v0.1.3 — JOB 01 visual and turn-orientation correction (23 December 2026)
**Status:** corrective review build. Owner rejected v0.1.2 Home/buttons and fixed green-side Ludo dice. Do not progress to JOB 02 until Owner approves actual runtime visuals and movement.
- Replaced Home panorama with newly authored full-frame artwork using the approved design reference, including a coherent tabletop foreground. The selected world is highlighted; one physical PLAY control opens setup. No slices of the concept screenshot. PLAY and ROLL have independent transparent renders from original modeled dice, not cropped design mockups. Settings/setup/HUD styles rewritten instead of layered CSS overrides.
- Ludo: dice has separate seat-owned docks for all four colors; the active seat alone holds the live physical die. Physical die is clickable during a human roll phase, alongside the accessible ROLL control. As turn changes, camera orbits smoothly by the shortest angle, in 3D and 2D, and player badges rotate to their relative positions. Two-player games preserve opposite seats. Same-player bonus does not trigger a camera rotation; input and AI roll wait for camera settlement. Previous roll is retained in history rather than attributed to the next player.
- Art is not yet full production fidelity: existing Royal geometry/board surface and remaining theme kits still need art acceptance; no new Property economic rules or gameplay rule changes. Canvas fallback has quarter-turn orientation but not physical 3D dice. Target device frame-rate and all movement interactions require manual acceptance.
- Validation: 24 automated tests, including unique seat docks, shortest-angle and relative seating, previous rules, animation and GLB parsing; TypeScript and Vite production build pass. Local Chromium software-WebGL review opened new Home and completed a forced 2-roll in four-player local Ludo from red to blue in both 3D and 2D; the physical die, camera and badges changed to blue, with no page errors. Target device performance and Owner visual acceptance remain pending.
- Root-overlay delta only, based on v0.1.2 (do not apply to older builds). Includes service-worker cache version bump and single history file. No dependency changes.

## v0.2.0 — Integrated development candidate (23 December 2026)
**Status:** engineering candidate for owner review; NOT final visual acceptance. Overlay delta for v0.1.3 only. No dependency changes. No online functionality.

### Included
- Board engine: agreed 100-cell Snakes & Ladders route map (8 each; longest snake 77→27, final snake 96→80; 100 is finish); same map used by 2D/3D and movement path. Old jungle board GLB is intentionally no longer loaded at runtime because its embedded layout is obsolete.
- Property Empire: square 40-cell perimeter, four square corners, nine portrait-format spaces per side; entire tile frame rotates per side. Corners clockwise from bottom right along bottom: MULAI, Hanya Lewat, Akses Bebas, Penjara. Original 20 locations per theme, 4 transport, 3 utility, 3 tax, 3 chance and 3 community cells. Red Dana Umum, green Kesempatan. Map data from prior review references (Natural Earth public-domain base); architectural miniatures are placeholder original artwork, not licensed city photography.
- Two modes: Basic 1/2 lap purchase eligibility and bonus on total 12; Advanced immediate eligibility, doubles and third-double jail, mandatory auction, group/even building and mortgage. Starting balance 1,500 units; 200 per completed lap; Rp1,000/unit on Indonesia, $1/unit elsewhere. Property rent schedule, buildings and hotel, transport/utility rent, card events, free-access selection, debt liquidation/bankruptcy and last-solvent win. Local player-to-player transfer offer and AI acceptance heuristic. 16 distinct events per deck; independent shuffling, held release cards, redeem/use options, event card front with context-specific vector illustration and narrative. Bot cards display for three seconds before acknowledgement.
- Native Three.js themed miniature models (explorers/knights/astronauts/vehicles) and scenery variations, tapered patterned snakes, board previews from real renderer. Free 3D zoom-to-cursor/orbit/pan; orthographic pan/zoom; player/all camera settings, dice anchored to active seat, camera stops automatic tracking after manual camera action until reset. UI changes: floating HUD, borderless world labels, physical dice controls, live actual-board setup preview, Indonesian interface labels.
- Version stamp, npm manifests and PWA cache updated to 0.2.0. Saved Ludo/Snakes retain the original state schema; earlier Property saves are incompatible with the new economy/layout and are not resumed. The previous active Property save is backed up under legacy-property-0.1.3 on first new save.

### Verification and open acceptance gates
- 35 automated tests passed, TypeScript/Vite production build passed. No browser acceptance: Chromium shell found but binary missing; live frame-rate, touch, layout, asset fidelity and WebGL visual checks remain pending. Vite warns about main bundle size (~1.19 MB uncompressed).
- The nine themes are working procedural miniatures, not the final approved detailed art kits. Home still uses the original full panorama (not cut into board textures); actual interactive 3D island Home, unique full character portraits, final photographic city tile library with distribution rights, custom production-quality event illustrations and detailed scenery remain unfinished. No claim that final mockup fidelity was achieved.
- Indonesian text is the current default; complete bilingual setting, consistent translated history for legacy saves, final typography, full card back/deck drawing animation and per-player acknowledgement are pending. AI acknowledgement is timed. Trade consent is a local handoff rather than a networked offer; AI economic strategy, trade of held release cards, all edge cases of forced bail/debt, timed/turn-limit match modes and final balance acceptance remain pending.
- Owner review gates: Home & setup visual hierarchy; gameplay 2D and 3D for all nine themes; snake paths and ladder traversal; dice placement/active seat and camera rotation/zoom; Property 40 spaces and typography, each card event, financial transactions and localization. Do not mark approved until actual screen and play tests pass. 
- Commands in Codespaces after extracting changed files into repository root (same paths): npm ci; npm test; npm run build; npm run dev. Stop any previously-running Vite process first. Open forwarded port 5173; reload. Check version 0.2.0. If old PWA is shown, close old tabs and reload or unregister stale service worker without clearing IndexedDB.

## v0.3.0 — Visual Reconstruction & Asset Library (23 December 2026)
**Status:** review candidate; owner runtime visual acceptance pending. Overlay on v0.2.0. No gameplay engine rule rewrites or new npm dependencies.
- Home: original panoramic backdrop retained; redesigned typographic brand, carved destination controls, independently rendered true 3D rotating start die and browser fullscreen action. Home landscape itself is still a 2D panorama, not a fully modeled interactive world.
- Setup: live Three.js board preview using the same scene as play; miniature theme/mode/view selectors, numbered carved tokens, player figurines, physical die/start control, responsive bounded preview and independently scrollable setup options. Nine themes use the existing plus newly authored geometry/material variations; some environments and models remain low-poly.
- Art: 60 distinct location/property photographic-style game illustrations (20 each) and 16 facility/event illustrations, in four WebP atlases. These are generated artwork, not verified camera photographs; some event illustrations are reused by related events. Board cells and deed artwork use consistent atlas coordinates. Fonts include their SIL OFL license files.
- Gameplay display: new player figurine badges and Ludo relative seating, board sizing and non-overlapping dock areas, physical die model, fullscreen control, fixed-seat versus rotating active-seat camera direction (manual orbit/pan/zoom retained), eased tumbling to the predetermined die face. Property cash changes show a paper receipt with signed net changes and before/after balances; human acknowledges before commit, computer continues after 2.1 seconds. Receipt currently summarizes actual net balance changes, not an itemized pre-payment approval workflow. Existing chance/fund narrative and 16-card rules preserved; red Dana Umum and green Kesempatan.
- Source verification: npm run build passed; npm test passed (40/40, includes five new asset/geometry/style tests). Engine, property rules and board topology unchanged. Build warns about a >500 kB JavaScript chunk. Browser runtime screenshot and frame-rate QA could not be performed here (Chromium binary unavailable, local network interface inaccessible). This is not a claim of exact matching to approved mockups.
- Remaining acceptance: compare actual Home, all nine setup/board themes, mobile and desktop layouts, camera, dice and real transaction receipts against approved art before advancing. Actual verified city photos, more detailed environment models, itemized payment/notice flow, enhanced effects, Basic jail escape after three unsuccessful turns, full camera behavior verification remain to be finalized. Online synchronized multiplayer is deferred to v0.5.0; no simulated online UI.
- Delivery: source delta only. No dist or node_modules. From Codespaces repo root after applying delta and committing/uploading to main, use git pull --ff-only (only when working tree is clean), npm ci, npm run build, npm run dev. Verify 0.3.0 in package.json and Home; if old PWA cached, hard-refresh or unregister old service worker. Do not overwrite uncommitted unrelated files.

## v0.3.1 — Visual Recovery & Regression Control (24 December 2026)

**Status:** implementation candidate; NOT visual-acceptance PASS. v0.3.0 is rejected as a visual baseline. Approved designs remain authoritative; no fresh mockup or new art direction was created.

### Permanent design lock
- Preserve natural, unboxed Home game names from the v0.2.0 Home presentation; full stage image without forced clipping, legible title, physical 3D die large enough to serve as the main action.
- Game Setup and match HUD are game scenes, not web form panels or generic header/footer bars. No decorative gold frames or square button grid around the setup. Controls are physical tokens/miniatures, plain text, or the approved small stone controls.
- The approved **Boardverse_Snakes_Ladders_Visual_03(1).html** is the Forest authority (SHA-256: eaa55cac28ad849e960e0f88e1db0932b12dc2b428a2ba42ad9b3246d241eca7). Geometry, forest clearing, layered trees, ruins, number placement, snake shape and ladder construction were ported from its source, with coordinate scaling for the existing live engine rather than a standalone demo or a PNG board screenshot.
- Ludo home seats use the same ludoPoint source for all individual pawn positions and physical sockets. Royal must contain castles; Classic and Galactic retain their own distinct materials and geometry.
- Property Empire remains square, 40 perimeter tiles, portrait tiles from each side's view, 20 properties per theme. Dana Umum red, Kesempatan green; 16 cards per deck, narrative/illustration and keep/redeem release card. Photos of previous board mockups are used per corresponding city/property (not repeated generic building icons). Special facilities and cards use original photographic-style illustration atlas. Existing card behavior, transfer notices, purchase rules, jail rule and 1/2 lap setting are unchanged.
- Preserve all previously adopted rules, active-side physical dice, smooth movement and dice settlement, POV vs All, free orbit/pan/pointer zoom, save/resume, local vs AI modes. Real-time online multiplayer is a later open item, not claimed implemented.
- Do not replace approved visuals by inference. A new decision is needed only for a real departure from an approved design; not to reconfirm what is already locked.
- No layered !important overrides. Delta only, one HISTORY.md; do not modify unrelated rules.
- Technical checks and human visual comparison are separate gates. A successful build never establishes visual acceptance.

### Changes and safeguards
- Main Home and Setup rebuilt without prior chip plaques, bordered setup panel, wooden HUD tray, or persistent camera button strip. In-game 2D/3D, POV/All and recenter are in settings. Dice hit target and label project from active 3D model; Space is a keyboard alternative. Fallback 2D has its own roll action.
- Forest reuses original scene implementation and approved route order; actual 3D scene contains forest ground, trees, stonework and explorers. Board renderer and movement use shared route points; original live states and valid turns are retained. No hardcoded demo positions.
- Royal castle assets and property infrastructure are imported as hashed Vite assets; 60 distinct reference photo files, four atlases and GLB files included for reliable build resolution. Photo source references retained in packages/engines/recovery-assets/cities/source-references.json. Attribution does not establish redistribution rights: third-party reference photographs are for internal visual review; public release requires clearance or replacement with licensed photography.
- Updated service-worker cache key, version display, package/lock versions; optional legacy precache paths do not block installation. New assets are fetched by built URLs.
- All 40 previous automated tests pass; 7 added tests pass (47 total). Added checks: all 16 socket centers across each Ludo theme, exact approved Forest routes, player dice docks, complete card image mappings, bundled assets, 60 photo paths, successful CPU-only construction of full Forest geometry. npm run build passes, with bundle-size advisory. All tests are technical; no screenshot, visual-comparison or hardware frame-rate claim.
- Local Chromium executable unavailable and browser cannot connect to local preview (ERR_CONNECTION_REFUSED). Actual rendering, animation smoothness, photo appearance, responsive fit and remaining non-Forest theme visual parity must still be reviewed before accepting or publishing this version. Do not promote this candidate as final.

### Apply delta (review environment only)
Extract ZIP at repository root on top of **v0.3.0** (preserve other files). No dist or node_modules in ZIP. Run npm install, npm test, npm run build, and npm run dev (or stop and restart your existing development server). Verify footer build 0.3.1; if an earlier build persists, pull the latest commit, restart server, and hard refresh. Do not publish the review photos until rights are confirmed.

## v0.3.2 — Arena Recovery, Theme Objects & Event Narratives (24 December 2026)

**Status:** review candidate; technical checks passed, visual acceptance still open. Delta applies to v0.3.1. All existing approved design locks in v0.3.1 remain in force. No new mockup or redesign of accepted Home/Setup components, no change to game rules or route tables.

- Fix the cross-game arena regression: the generic layout selectors had been replaced incorrectly, leaving player list items in normal document flow. Restore a full-viewport board, a separate absolute player overlay, compact seat badges, and a flex header with back/title on the left and history/fullscreen/settings on the right. Preserve responsive adjustments and floating game HUD; no new decorative frames.
- Forest continues to use the approved original live scene. Dragon Valley now has real volcanic ground, cratered mountains, lava and smoke outside the playing area, and distinct horned dragons (scaled serpentine bodies, muzzle, teeth, whiskers, horns and claws) following the existing eight snake routes. Add a mountain explorer pawn variant. Canvas compatibility fallback remains simpler than WebGL.
- Royal has a central 3D crown, Classic a trophy, Galactic an energy reactor; finished pawns are separately arranged around the center sculpture without altering the logical finish. Existing home socket/pawn alignment preserved.
- Property development uses individual miniature houses (levels 1–4) and a hotel (level 5), with ownership marks, doors, windows and theme-appropriate miniature roofs; each model fits its corresponding property cell. Existing pricing, development, rent and ownership behavior preserved. City art and card illustrations already bundled in v0.3.1 remain unchanged; the prior third-party review-photo rights limitation still applies.
- Expand all 16 Kesempatan and 16 Dana Umum event stories. Show the event narrative, illustration and explicit action/amount in the existing green/red card presentation. Preserve every title, effect, amount, mapping, deck count, and keep/redeem choice. No new card mechanics.
- Reduce repeated scene preparation: reuse parsed GLTF templates and latest Forest scene resources, allow loading UI to paint before heavier board creation, populate architecture and property art progressively, pause unnecessary static preview rendering, refresh shadows when invalidated. Roll and movement durations are deliberately unchanged; actual end-to-end latency/fps improvement requires device measurement.
- Tests: 53/53 passed (47 prior assertions plus 6 new suites). Verified exact shared arena CSS positioning, layout/header controls, 32 unchanged card definitions excluding prose, explicit card directives, Dragon route and volcano geometry, distinct finish sculptures and non-overlapping finished pawn display centers, 300 property development stages inside their tile bounds, and Forest resource reuse/lease safety. npm run build passed; Vite reports large JS chunk advisory. Rules and game topology unchanged.
- Browser-render, animation smoothness, device latency, and screenshot comparison are unverified: no working local Chromium preview endpoint here. Do not claim visual acceptance. Real-time online multiplayer is not included; current modes remain local same-device and versus computer. Do not change agreed layout or scope for the next review.
- Apply on v0.3.1: extract only these changed files at the existing repository root. Stop running dev server; run npm test, npm run build, npm run dev. No new direct npm dependency; if dependencies are missing use npm ci. Verify Home shows 0.3.2. If deployment still shows an older build, verify the Git working tree/commit, restart the server and hard refresh; preserve local work. No dist or node_modules shipped.
