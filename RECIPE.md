# Recipe 01 · Buttermilk pancakes

- **Yield** · One interactive maple plate, unlimited refills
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

For another upright dish, reuse the field and gesture handling only if a through-cut makes sense. Supply the new profile, portion scale, toppings, objects that block a tap and an interior builder. The current adapter still assumes pancake dimensions. The [honey order](REQUIREMENTS.md#s5--honey-order) is paused. Its portion limit differs from this recipe.

## How the pieces fit

Follow [the architecture](ARCHITECTURE.md) for the gesture path, coordinate systems, return values and packaging. Check the result against the [eating plan](tests/qa-browser/eating/QA_PLAN.md), including a second cut through the first.

## Who is at the table

The [Concept of Operations](CONOPS.md) follows the diner and the next cook. The [audience](AUDIENCE.md) and [voice](VOICE.md) guides cover the cues each needs. Use the [next order](ROADMAP.md#when-the-next-order-arrives) to plan another meal.
