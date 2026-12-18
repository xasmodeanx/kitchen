# Keeping the kitchen open

The owner decides what to serve, acceptable changes to the experience and where to publish. The cook doing the work updates the recipe, implementation references, plan and evidence together. An independent reader checks the result. This is a handover agreement for each change. No unattended maintenance is running.

## Review triggers

| When | Action and evidence |
| --- | --- |
| Starting or resuming | Follow [AGENTS](AGENTS.md). Check pending edits, actual remote and current menu. Record uncertainty rather than inferring completion from a commit message. |
| New meal or changed interaction | Follow [the next order](ROADMAP.md#when-the-next-order-arrives). Challenge whether the diner needs each capability. Check failure paths and previous dishes. |
| A render changes unexpectedly | Keep the failing revision, browser version, viewport, input sequence and a private capture. Compare the same plate at rest, cut and refilled. Check shader markers and shadow invalidation. |
| Dependency warning, browser change or new host | Check upstream versions, license and support, available alternatives, offline cost and changed APIs. Compare in isolation with the reference. Keep the previous runtime recoverable until approved and verified. |
| An incident or interrupted delivery | Preserve the actual state. Identify who was affected and whether the problem reaches saved files. Use [release recovery](RELEASE.md#rollback-and-rehearsal). Record the reproducible case, what missed it, remaining risk and retest. |
| Handover or pause | Update [current work](ROADMAP.md) and the dated [verification record](VERIFICATION.md). Keep private evidence outside Git. A future cook needs the next action and its trigger. |

## Ingredients supplied by others

The [constraints](CONSTRAINTS.md) identify versions and license files. The classic Three.js browser build logs a deprecation warning. It currently allows direct disk use. A change to modules needs clean offline tests, including the shader replacements and depth pass. The two Fraunces Latin fonts are bundled. Changing metrics can shift actions over the food, so inspect narrow screens.

| Runtime input | Distribution | SHA-256 of vendored file |
| --- | --- | --- |
| [three.min.js](src/vendor/three.min.js) | `three@0.160.1/build` · MIT | `170c6789f43217c96b3170f4b42fafe135de7f7cd48497a4218f9757ee1d49fa` |
| [roman.woff2](src/vendor/roman.woff2) | `@fontsource/fraunces@5.2.5` Latin 500 normal · OFL | `7975c1ef7caf89d0606dd985d35abe31a619c19262cf13f5a05938cc68fb27b2` |
| [italic.woff2](src/vendor/italic.woff2) | Same package, Latin 400 italic · OFL | `475b154af19c6b4ef371db22078b5044a078ce2467e11ef22a7b87f77837caf3` |

The page embeds those inputs and notices. Node.js, Playwright and Chrome are local tools. The hashes identify the reviewed bytes. They cannot authenticate a future download. For a replacement, verify upstream provenance, inventory the shipped files again and update the evidence together.

## Handover exercise

For KIT-REQ-011 give another cook a clean checkout without the original conversation. Ask them to find the meal, limits, working branch, next action and one design choice with a test and its actual result. Have them explain what survives reset, reload and seconds on the maple page. Ask them to use the [paused order](REQUIREMENTS.md#s5--honey-order) to explain what the diner can receive after an interruption and at a separate later meal. Check that they distinguish a correct readback from an implemented feature. Ask which records a changed topping or gesture would affect. Choose a changed ingredient or gesture from Git. Compare the plan, recipe and evidence with the scenario, actual source and served outcome. A stale record fails this check even when the meal works. Record any supplied hints.

For KIT-REQ-010 have the cook rebuild without generated files, compare with the recorded serving and exercise the offline file. In a disposable copy try the [drift and recovery exercise](RELEASE.md#rollback-and-rehearsal). If the live edition differs, preserve both copies and investigate before replacing either. A technical rebuild, an assisted reading and an unaided human trial answer different questions.
