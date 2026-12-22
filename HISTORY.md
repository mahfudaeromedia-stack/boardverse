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
