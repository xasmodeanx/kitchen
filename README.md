# The Kitchen

## [Buttermilk pancakes · Take a seat](https://xasmodeanx.github.io/kitchen/)

Four pancakes, two pats of butter, blueberries, mint and maple syrup. You can turn the plate, lift the pancakes apart, and eat the whole stack. Seconds are on the house.

**Save an offline copy.** Download [the single HTML file](https://raw.githubusercontent.com/xasmodeanx/kitchen/main/index.html) and open it in a WebGL browser. Keep the file anywhere. Its scripts, fonts and textures work offline. Each new page load starts with a full plate.

| When you want to… | At the table |
| --- | --- |
| Pick a bite | Tap or click the food. The cut goes through all four layers. |
| Let the kitchen choose | Use **Take a bite**. Enter or Space works with the button focused. |
| Look around | Drag, use the circular arrows for automatic rotation, or focus the scene and use the arrow keys. |
| Look closer | Pinch, scroll, or use + and −. Full screen appears where supported. |
| Inspect a cut | **See layers** lifts the cakes and hides the glaze. **Restack** brings it back. |
| Get your bearings | **Reset view** or Home restores the camera and closes the layers. The bites stay gone. |
| Order seconds | Finish the stack. **Seconds?** serves a fresh plate. |

### How lunch happened

Someone came in hungry. There was just one dietary restriction. The food had to be a lifelike Three.js model.

We made a kitchen in Git and served pancakes on GitHub Pages. Then the diner tried to take a bite. Nothing happened.

That was how we discovered the difference between a beautiful stack and lunch. We cut into the pancakes, gave the bites a fluffy interior, let the crumbs fall, and made sure there would always be seconds.

### Back in the kitchen

- [Concept of Operations (CONOPS)](CONOPS.md) follows a diner from the first bite to seconds and a new cook through the handover.
- [Recipe card](RECIPE.md) covers the ingredients, the order of assembly, and why a bite works.
- [Kitchen notes for the next cook](AGENTS.md) explain how to check the current plan, reproduce lunch and keep the records current.
- [What to preserve](REQUIREMENTS.md) pairs with [how to check it](VERIFICATION.md). [Constraints](CONSTRAINTS.md) explain which changes need special care.

**One repo, one working main.** Edit [the ingredients](src/). The root [index.html](index.html) is the self-contained serving. From a clean checkout, run `node build.cjs --check` to compare the two without changing anything.
