# Browser checks

The current plans exercise the **maple** serving. Both the completion and refill checks in the first runner expect the maple finish. The [honey checks](../../VERIFICATION.md#s5--honey-acceptance-plan) are deferred.

Run locally from the repository root. The page has no test dependencies. The optional runners need Node, Playwright available to `require('playwright')` and Chromium. The reference run used Node 24.22.3, Playwright 1.62.1 and Chrome 159.0.8154.58 on Linux with software WebGL. Set `CHROME_PATH` to a local Chrome executable when needed. Use a short writable temporary path if Chrome reports a socket error. No hosted jobs are needed.

| Plan | What it covers |
| --- | --- |
| [Dining](dining/QA_PLAN.md) | Opening composition, display sizes, orbit, layers, zoom, keyboard and live delivery |
| [Eating](eating/QA_PLAN.md) | Chosen and automatic bites, overlaps, gestures, crumbs, empty plate and seconds |
| [Recovery](recovery/QA_PLAN.md) | Offline opening, canceled input, context loss, resize, disabled graphics and clean reload |

### Run all local checks

```sh
node build.cjs --check
node --test src/bites.test.cjs tests/records.test.cjs
node test-browser.cjs
node tests/qa-browser/replay.cjs
```

The first browser runner tests the low rim, visible food, layer control, view reset, keyboard completion and touch refill. The second exercises multiple window sizes, pointer cancellation, food image comparison, normal-motion garnishes and interrupted or unavailable graphics. Both open local files offline. To test a preview append `dist/Breakfast.html` to either browser command after building it. Use `src/index.html` for the separate source page. Resolve paths from the project root.

Review the images in the new ignored `qa-temp/meal-*` folder. The replay prints the local entry file hash. For the editable path that hash covers only its HTML, so also identify the full source revision. Keep screenshots and browser profiles out of the repo. Complete the visual and manual steps in each plan before claiming that coverage. Record revision or input hashes, environment, motion setting, viewport, command, expected and actual outcomes, limitations and next check in [verification](../../VERIFICATION.md).

A browser launch problem or absent context-loss extension blocks that case. A completed command cannot establish visual quality, assistive speech or physical device performance. Report failures at the individual step. Keep the failing state for replay before fixing it.
