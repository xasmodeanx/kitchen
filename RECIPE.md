# Recipe 01 · Buttermilk pancakes

- **Yield** · One interactive plate, unlimited refills
- **Equipment** · A WebGL browser to eat, Node.js to reassemble the page
- **Units** · Three.js scene units, with Y up and the plate centered on the XZ plane

## Ingredients

| For one plate | What gives it character |
| --- | --- |
| 4 pancakes | Each layer starts 0.488 units above the last. A nominal radius of 1.91 varies around the edge. The toasted faces, pale side and porous cut interior each use a different texture. |
| 2 pats of salted butter | Rounded, softened corners, two different angles and a small melt pool. Both pats and their shadow come off as one garnish. |
| Maple syrup | One continuous amber surface with 12 runs and 8 separate pools or drops. It follows the rims and rests on the plate. |
| 20 blueberries | 7 on top, 13 around the stack. A dusty bloom and five sepals give each its crown. |
| 4 mint leaves | Veined surfaces curl away from a common stem position. |
| Finishing touches | 1,700 sugar flecks, 165 scattered crumbs, a speckled ceramic plate with two thin gold bands, and a dark tabletop. |

## Method

1. **Warm the griddle.** [food.js](src/food.js) starts a seeded generator at 570. Generate heat mottling, air pockets and small surface variations. Build each cake from a side and two faces so the underside is visible when lifted. Changing the order of random draws can change the whole plate.
2. **Dress the stack.** Lay the syrup over the assembled profile. Attach the top garnishes to the highest cake. Keep the surrounding fruit on the plate. When the cakes lift, hide the syrup sheet instead of stretching drips across empty air.
3. **Set the table.** [kitchen.js](src/kitchen.js) lights the plate from the side and behind, with a simulated window reflected in the glaze. [style.css](src/style.css) places the dish beside the menu on wide screens and below it on phones. Render on demand. Update cached shadows whenever the food changes.
4. **Cut a mouthful.** [bites.js](src/bites.js) casts a ray through the selected point. The first visible ceramic surface stops it. A food hit cuts a slightly scalloped circle of nominal radius 0.72 through the aligned stack. A garnish hit removes that garnish. Nearby garnishes can also go with the bite.
5. **Expose the crumb.** One 384 × 384 field spans seven units across the plate. It combines bites and clips surfaces, sugar, glaze and shadows. Trace the combined outline and fit a strip of interior geometry between each pancake’s faces. Old walls inside overlapping bites disappear.
6. **Clear the plate.** Automatic bites favor substantial pieces on the side facing the diner. The kitchen estimates the remaining area from 1,257 sample points across the nominal disk. Below 4% it clears the last scraps and loose fruit. That threshold saves the diner from chasing tiny slivers.
7. **Offer seconds.** Each nonfinal bite scatters nine crumbs from a reusable pool of 48. Their paths vary. With reduced motion they appear settled. Clearing or refilling removes the loose crumbs. Seconds restores the original model, camera, toppings and controls.

## Why this recipe works

The model uses real geometry so a diner can turn the plate and inspect a cut from above or below the top layer. A horizontal bite field avoids repeatedly subtracting complex meshes. The trade-off is a vertical cut through every layer, even in the separated view. A slanted utensil or independently moving food would need a new cutting design. Syrup is a shaped surface, so it does not flow into a fresh cut.

For another upright dish, reuse the field and gesture handling only if a through-cut makes sense. Supply the new profile, portion scale, toppings, objects that block a tap and an interior builder. The current adapter still assumes pancake dimensions. No second dish is planned.

## How the pieces fit

| Boundary | Contract and failure to watch for |
| --- | --- |
| [Entry](src/index.html) → viewer | Load Three.js, bites, food and kitchen in that order. Keep accessible labels and the announcement region connected to the controls. |
| Viewer → recipe | `plateBreakfast(scene)` adds the objects and returns the meal. `separate(amount)` moves layers from 0 through 1. `frame(now)` takes milliseconds and reports whether crumbs still need animation. |
| Viewer → meal | `hit(camera,u,v)` uses normalized canvas coordinates from the top left. A miss returns null. **Never pass a miss to bite.** `bite(null,yaw,reduced)` requests automatic selection. Yaw is in radians. A direct bite takes the hit object. |
| Meal → viewer | `count` counts bites. `done` switches the primary action to seconds. `serve()` resets the food. The viewer resets the camera separately. Meal state belongs to the open page. |
| Source → table | [build.cjs](build.cjs) inlines scripts, CSS, both fonts and licenses. One HTML file avoids split asset versions and lets the diner save a working copy. A second tracked copy of the app requires an exact build comparison. |

## Who is at the table

The [Concept of Operations](CONOPS.md) owns the four scenarios. Use these audience and voice cues when changing how the meal looks, reads or responds.

| Scenario | Audience and perspective | Voice and feedback |
| --- | --- | --- |
| [S1](CONOPS.md#s1--come-back-for-lunch) | A visitor may have only a phone and a link or a saved file. | Put the food first. Warm gold, cream text and a dark table frame the dish. Keep the controls legible on a phone. If graphics fail, explain how to recover. |
| [S2](CONOPS.md#s2--choose-a-mouthful) | The diner directs the meal. A nearby observer sees the same missing piece. | Short action labels distinguish eating, looking and resetting. Announce bite counts for people using assistive output. Keep the tally out of the visual centerpiece. |
| [S3](CONOPS.md#s3--finish-and-ask-for-seconds) | Touch, mouse and keyboard users need to recognize when the plate is empty. | Keep the same primary button. Change **Take a bite** to **Seconds?** only at the empty plate. Announce the fresh serving when it arrives. |
| [S4](CONOPS.md#s4--hand-over-the-kitchen) | A new maintainer may know nothing of the original conversation. | Keep work instructions here in the repo. Put only the diner experience in the rendered page. |
