# How to check lunch

## Serving record

- **First plate** · `96feaa6` allowed inspection. The diner could see the food but could not eat it.
- **Edible plate** · `36906ca3dd530505ad071f26e5d323db500dd78b` introduced eating and seconds. The first recipe import at `049a08e` added the editable files for this exact serving. Use that revision to reproduce this baseline. The two earlier commits have only the finished page.
- **Reference file** · 772,006 bytes, SHA-256 `7bc4aa6697d23baca22b73c15bf3893f756569a733ef8dd75649657b0c46da65`. On 2026-12-18 the file downloaded from Pages matched this digest. The address is in [README](README.md). Keep this entry as a baseline when adding a new serving.

## Acceptance

Results below refer to the edible plate on 2026-12-18. Chrome ran on Linux with software WebGL. Phone sizes and touch were emulated. “Observed” means a visual check of rendered views. “Passed” means a named test or direct comparison met its expectation. See [scenarios](CONOPS.md) and [requirements](REQUIREMENTS.md).

| ID | Scenario | Procedure and expected outcome | Evidence | Result |
| --- | --- | --- | --- | --- |
| KIT-REQ-001 | S1 | **T001** Turn the dish and look above and across the plate. Look for four toasted cakes, uneven edges, glaze following the profile, and grounded toppings. | Desktop and phone render review | Observed. Human judgment of realism remains subjective. |
| KIT-REQ-002 | S1 | **T002** Open the public URL in a fresh browser. Expect a full serving. Tap through lunch and order seconds. | Live Chrome at 390 × 844, HTTP 200 and matching download | Passed |
| KIT-REQ-003 | S2 | **T003** At 390 × 844 drag from (193,490) to (193,370). Tap (183,571) on the rim, then (183,545) on food. Expect zero bites then one at the food. | [Browser replay](test-browser.cjs) and visual rim check | Passed after the rim fix |
| KIT-REQ-004 | S2 | **T004** Take two overlapping bites and lift the layers. Check all four cut interiors and the absence of a wall across the overlap. | [Contour test](src/bites.test.cjs) and separated render | Passed for overlap. Interiors observed. |
| KIT-REQ-005 | S2 | **T005** Tap butter, then a berry and a syrup run. Inspect the cut and shadow from the side. Those toppings should disappear with the bite. | Garnish and turned views | Observed |
| KIT-REQ-006 | S2 | **T006** Take a nonfinal bite. Look for crumbs landing on the plate. With reduced motion expect settled crumbs. | Post-bite captures with both motion settings | Settled crumbs observed. Flight timing was not measured. |
| KIT-REQ-007 | S3 | **T007** Finish by keyboard alone after a manual bite. Expect a bare plate and the seconds action. | Automatic progress test and browser completion | Passed |
| KIT-REQ-008 | S3 | **T008** Request seconds. Compare the opening and restored frames at the same size after controls settle. | Browser screenshot equality | Passed |
| KIT-REQ-009 | S2 | **T009** After a bite, drag back to the start, pinch, cancel a touch, separate layers and reset. Expect the same bite count. | Gesture replay and reset assertion | Passed |
| KIT-REQ-010 | S4 | **T010** Build from a fresh checkout. Compare to the tracked page and the reference hash. Change a disposable input and expect a mismatch. | [Build check](build.cjs) | Passed. Two clean-copy builds matched. The check rejected a changed stylesheet and passed after restoration. |
| KIT-REQ-011 | S4 | **T011** Follow the handoff without chat history. Locate the current dish, working branch, limits, design decision, test, result and next step. | [Maintainer guide](AGENTS.md) and record review | A separate model reader recovered the workflow, decision and regression. This was a guided reading. Human discovery remains untested. |

## Read the meal from both sides

For a change to the [Concept of Operations](CONOPS.md), ask a reader with only the repository to explain what a diner will see after a canceled gesture, a view reset, a reload and a request for seconds. Ask how a replacement cook would handle a mismatch between the recipe and the live page. Compare the answers to S1–S4 and the evidence above. A reading checks understanding. Browser behavior and recovery still need their own evidence.

On 2026-12-18 a separate model reader distinguished the interrupted meal, shared page and cook handover using the linked records. The reader had seen maintainer guidance, so this was assisted. The README now says **Save an offline copy** to avoid implying that a download saves progress.

An offline Chrome replay of the reference file at 390 × 844 confirmed that view reset and a canceled touch preserved the first bite. Reloading allowed a first bite in the same spot again. Forcing graphics context loss and rotating to 740 × 360 left the recovery message visible and controls disabled. Reloading restored a fresh serving with controls enabled.

## Replay and limits

Use the [local commands](AGENTS.md#make-one-change) first. Node 24.22.3 ran the unit tests and packaging. For a repeatable browser check use an environment with Playwright available to Node and a Chromium browser. We used Playwright 1.62.1 with Chrome 159.0.8154.58. Set `CHROME_PATH` to a local Chrome executable if needed. Run `node test-browser.cjs` for the root serving or `node test-browser.cjs dist/Breakfast.html` for a preview. For a Chrome socket path error, choose a shorter writable temporary directory and rerun. The browser runs offline with reduced motion. It checks the rim, visible food, layer control, reset, keyboard completion and refill. The remaining visual and gesture checks above need separate observation.

Try 360 × 640, 740 × 360 and a desktop window. Check control reach, arrow keys, zoom, automatic rotation, full screen where offered, and restacking. Disable WebGL to check the explanation and disabled controls. After a lost context, resize and confirm the recovery message stays visible. Reloading starts a new plate. The original viewer was tested with WebGL disabled. Repeat these checks after viewer changes.

**Keep the rim case.** The first eating implementation checked only food intersections, so a tap on the raised ceramic could eat hidden syrup. The same tap failed before adding the ceramic and both rim bands to the distance-ordered hit test and passed afterward. Checking the adjacent food prevents an always-disabled tap from passing.

A failed browser request for the host’s default favicon was observed separately from the meal. No physical phone, native Windows or screen reader acceptance is claimed.
