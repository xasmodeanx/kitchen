# Architecture · One table, one recipe

Start with [who is eating and why](CONOPS.md). [The recipe](RECIPE.md) owns food quantities and assembly. This document owns the boundaries that make a change safe. Each decision below links to the promises it supports. [Verification](VERIFICATION.md) names the relevant source symbols and evidence.

## D1 · Present the plate

**S1 · KIT-REQ-001.** [The editable page](src/index.html) loads the bundled renderer, [bite logic](src/bites.js), [recipe](src/food.js) and [viewer](src/kitchen.js) in that order. The viewer owns the camera, light and frame loop. The recipe adds the table, plate, edible meshes and contact shadows to the scene. [CSS](src/style.css) arranges the controls independently of camera movement.

A photograph could preserve the opening composition cheaply. It could not reveal the underside of a lifted pancake or a cut at an arbitrary point. Procedural geometry and seeded surface textures allow both and keep the page portable. They cost graphics time. The viewer caps resolution, draws on demand and refreshes the cached shadow map when layer separation or the meal changes. Appearance remains a human judgment. See [visual criteria](tests/qa-browser/dining/QA_PLAN.md).

## D2 · Interpret a gesture

**S2 · KIT-REQ-003, KIT-REQ-009.** Follow one tap from screen to scene.

1. The viewer tracks captured pointers. One primary-button contact can become a tap. Motion over seven CSS pixels cancels tap eligibility, even on a return to the starting point. A second contact, wheel event or cancellation disarms it too.
2. At release, the viewer converts coordinates inside the canvas to fractions measured from the upper left. The meal casts a ray using the current camera. Hidden objects are skipped. A cut wall or whole garnish remains selectable even where the bite field marks the original surface as consumed. A closer ceramic hit stops the search. Loose crumbs and sugar are decoration.
3. A miss ends the gesture. **Passing a miss to the bite operation would choose an automatic bite.** Only the button intentionally asks for automatic selection.
4. The meal applies the bite, the viewer updates the available actions and status, invalidates shadows and schedules a frame. The page writes no saved progress.

A fixed screen hit zone would be simpler but would miss after orbit, zoom or separation. Including the plate in the distance ordering fixes the [rim regression](tests/qa-browser/eating/QA_PLAN.md).

## D3 · Cut and dress

**S2 · KIT-REQ-004, KIT-REQ-005, KIT-REQ-006.** Food lies in world XZ with Y up. One field stores the union of bites. CPU sampling filters consumed hits and estimates coverage. The contour supplies segments to each layer’s wall builder. Material and depth shaders share the field so color, sugar and shadows disappear together. Toppings registered as whole groups disappear on a direct hit or within their configured margin. Falling crumbs reuse a bounded pool. Their landing positions vary.

The choice favors repeated cuts through aligned layers over a general mesh subtraction engine. Moving a layer vertically preserves its outline. Horizontal motion, a sideways bite or a liquid would break that assumption. The per-layer interior follows the changing outer radius. Check for gaps and duplicate walls after overlapping bites. Inspect the served result when changing Three.js shader markers, instancing, depth materials or texture filtering.

## D4 · Finish, reset and recover

**S2–S3 · KIT-REQ-007, KIT-REQ-008, KIT-REQ-009.** The viewer owns orientation, zoom, spin and layer separation. The meal owns the field, count, completion flag, garnishes and crumbs. Selecting a surviving sample on the near side makes progress when a tiny target would be difficult to hit. Finishing clears the remaining pieces. Exact tuning belongs in the recipe.

| Event | Meal state | View and feedback |
| --- | --- | --- |
| Inspect or reset halfway | Same cuts and count | Reset closes layers, stops rotation and restores framing. |
| Last mouthful | Empty, no crumbs | Reset view, hide layer action and offer seconds on the existing button. |
| Order seconds | Clear mask and interior walls, restore objects, reset count | Restore view, controls, description and fresh-serving status. |
| Lost graphics context | Current page becomes unusable | Guard pending draws and resizes, disable controls and request reload. Check [recovery legibility](ROADMAP.md#open-work). |
| New page load | Fresh meal | No data migration or synchronization. |

Persisting progress could suit a different use case. It would change what the next visitor inherits. The current handover and offline scenarios call for fresh loads.

## D5 · Reproduce and serve

**S1, S4 · KIT-REQ-002, KIT-REQ-010, KIT-REQ-011.** These paths answer different questions.

| Path | Input and output | Evidence boundary |
| --- | --- | --- |
| Unit | Node VM loads the field code with explicit pancake dimensions. | Geometry and progress invariants only. No rendering. |
| Editable | `src/index.html` loads neighboring assets. | Exercise changes before packaging. |
| Portable | [Build](build.cjs) normalizes text to LF and inlines styles, two fonts, four scripts and both notices. | Default writes `dist/Breakfast.html` through a temporary file. `--check [file]` compares bytes without writing, defaulting to the tracked root page. Missing markers, duplicate markers or a mismatch stop the check. |
| Published | Pages serves `index.html` from public main. | Compare a separate download and exercise the live URL. Neither a Git receipt nor a local comparison verifies delivery. |

One file can travel offline and avoids mixed script versions. Keeping it tracked duplicates the editable inputs and creates drift risk. The [release procedure](RELEASE.md) checks that boundary. External symbol references keep the verified source and serving byte-identical, without a comment-stripping build step.

## S5 · Open design questions

No design has been selected for the [honey order](REQUIREMENTS.md#s5--honey-order). D4 describes maple. Its viewer calls `meal.serve()` on the empty plate’s primary action. A fresh load initializes another full plate. Neither event establishes the diner's intent for S5.

The [one-stack limit](CONSTRAINTS.md#portion-limit) applies within each meal. A cook could take a separate order for the next meal. A page could instead offer an explicit way to start a new meal. The second option needs a clear distinction between returning to a partial plate and starting again. No interface, persistence or identity mechanism has been chosen. A lifetime count would reject valid later orders.

Keeping both toppings available preserves the original meal and adds another version to maintain. Replacing maple could change what an existing link delivers. Menu placement is undecided. Keep that link intact while the order is paused.

Golden wildflower honey, translucent ribbons, rounded drops, tiny bubbles and highlights are suggestions from the cook. Variety, quantity and appearance remain open. Any approach to D3 must account for cuts and separated layers.

## Interfaces for another cook

| Call | Inputs and units | Return and effects |
| --- | --- | --- |
| `plateBreakfast(scene)` | An initialized Three.js scene | Adds scene objects and returns meal controls. The viewer handles setup failure. |
| `hit(camera,u,v)` | Camera and canvas fractions in [0,1] | A visible hit returns `{x, y, z, garnish}` in world coordinates with an optional garnish. A miss returns `null`. |
| `bite(point,yaw,reduced)` | Hit or `bite(null, yaw, reduced)` for automatic choice, yaw in radians, motion preference | Mutates the meal. Read `count` and `done` afterward. An empty plate ignores further bites. |
| `separate(amount)`, `frame(now)` | Separation fraction in [0,1], animation time in milliseconds | Move the layers and control glaze visibility. The frame call returns whether crumbs still need animation. |
| `serve()` | Empty serving in normal use | Restore meal objects. The caller resets view and requests redraw. |

For another dish, first check whether the same cut, finish and handover still fit. Field size, sample radius, crumb landing ring and the shape of the adapter currently assume pancakes. Review each caller and rerun earlier meals before sharing or extracting more logic. There is no requirement for a general menu engine.
