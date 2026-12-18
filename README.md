# The Kitchen

## [Buttermilk pancakes · Take a seat](https://xasmodeanx.github.io/kitchen/)

Four pancakes, two pats of butter, blueberries, mint and maple syrup. You can turn the plate, lift the pancakes apart, and eat the whole stack. Seconds are on the house.

**Save an offline copy.** Download [the single HTML file](https://raw.githubusercontent.com/xasmodeanx/kitchen/main/index.html) and open it in a WebGL browser. Keep the file anywhere. Its scripts, fonts and textures work offline. Each new page load starts with a full plate of maple pancakes.

| When you want to… | At the table |
| --- | --- |
| Pick a bite | Tap or click the food. A bite through the stack cuts all four layers. |
| Let the kitchen choose | Use **Take a bite**. Enter or Space works with the button focused. |
| Look around | Drag, use the circular arrows for automatic rotation, or focus the scene and use the arrow keys. |
| Look closer | Pinch, scroll, or use + and −. Full screen appears where supported. |
| Inspect a cut | **See layers** lifts the cakes and hides the glaze. **Restack** brings it back. |
| Get your bearings | Use **Reset view**, or press Home with the scene focused, to restore the camera and close the layers. The bites stay gone. |
| Order seconds | Finish the stack. **Seconds?** serves a fresh plate. |

### How lunch happened

Someone came in hungry. There was just one dietary restriction. The food had to be a lifelike Three.js model.

We made a kitchen in Git and served pancakes on GitHub Pages. Then the diner tried to take a bite. Nothing happened.

That was how we discovered the difference between a beautiful stack and lunch. We cut into the pancakes, gave the bites a fluffy interior, let the crumbs fall, and made sure there would always be seconds.

### Back in the kitchen

- **Next lunch, still in planning** · [Cold turkey and avocado on sourdough](REQUIREMENTS.md#s6--turkey-and-avocado-lunch), with kettle chips and a dill pickle spear. See the [lunch plan](ROADMAP.md#s6--lunch-plan). Only maple is served today.
- **Returning to cook?** The [honey order](REQUIREMENTS.md#s5--honey-order) is on hold. Its limit of one stack per meal applies to that order. Read the [current plan](ROADMAP.md), [working instructions](AGENTS.md) and [change history](CHANGELOG.md).
- [Concept of Operations](CONOPS.md) follows the diner and the cook. [Audience](AUDIENCE.md) and [voice](VOICE.md) explain who sees what and how the table responds.
- [Recipe 01](RECIPE.md) gives the ingredients and method. [Architecture](ARCHITECTURE.md) explains the design and trade-offs.
- [Promises](REQUIREMENTS.md), [limits](CONSTRAINTS.md) and [evidence](VERIFICATION.md) lead to the [browser checks](tests/qa-browser/README.md).
- [Serving and recovery](RELEASE.md) and [sustainment](SUSTAINMENT.md) cover delivery, upkeep and handover.

**One repo, one working main.** Edit [the ingredients](src/). The root [index.html](index.html) is the self-contained serving. From a clean checkout, run `node build.cjs --check` to compare the two without changing anything.
