# The Kitchen · Concept of Operations (CONOPS)

**A diner should be able to come back for the same lunch. A different cook should be able to make it.**

S1–S4 describe the maple meal and its handover. [S6](#s6--a-cold-lunch) is the next lunch in planning. [S5](#s5--honey-pancakes-on-hold) is a separate order awaiting the diner’s return.

Our first plate looked ready. Then the diner tried to eat it. That moment tells us what matters here. The diner gets to choose a mouthful, see where it went and finish the meal. Maple diners can also ask for seconds. The cook leaves enough behind for someone else to keep that experience alive.

## S1 · Come back for lunch

A diner opens [the table](https://xasmodeanx.github.io/kitchen/) on a phone or computer. They may have only the link. In a browser with working 3D graphics, they find a fresh stack, recognize the pancakes and toppings, and can decide where to start.

**Coming back later.** A diner can [save a serving](README.md) before going offline. The file keeps that edition of the meal. It opens on its own, even if the kitchen has since changed the menu. Opening the link on another device starts a separate meal.

**If the plate never appears.** The page explains when graphics are unavailable and disables the controls. The diner can try a WebGL-capable browser with graphics acceleration. Losing the graphics context during lunch disables the controls and requests a reload. After a resize the message can be [hard to read](ROADMAP.md#open-work). Reloading starts a full serving.

## S2 · Choose a mouthful

Imagine turning the plate to reach the blueberry behind the butter. The diner expects the berry to survive the turn. Once it is in view, a tap or click takes the bite. Tapping the raised rim leaves food behind it alone. Someone looking over the diner's shoulder can point to the missing piece.

The diner can also let the kitchen choose with **Take a bite**, including by keyboard. A bite through the stack exposes the inside of each pancake, takes the affected toppings and leaves a few crumbs. **See layers** makes the cuts easier to inspect. The glaze returns with **Restack**. Eating with the layers apart still cuts through the aligned stack.

**If attention shifts.** A canceled touch, drag or pinch leaves the portion intact. The diner can put the device down and continue while that page stays loaded. **Reset view** brings the stack back together and restores the opening angle. The missing bites stay missing.

## S3 · Finish and ask for seconds

When only a little is left, the last mouthful clears the scraps, berries and crumbs. The diner can see the empty plate. The same button now offers **Seconds?** A diner using a keyboard can stay on that control. The page provides a status message for each bite, the empty plate and the new serving.

The diner can leave the plate empty or order again. Seconds brings back all four pancakes, the toppings and the opening view. A friend taking over the same open page inherits the plate as it stands. Handing them the link gives them a fresh one.

| When the diner… | What they come back to |
| --- | --- |
| Resets the view halfway through | The same half-eaten lunch from the opening angle |
| Reloads, reopens a saved file or follows the link anew | A whole serving of the edition they opened |
| Chooses **Seconds?** after finishing | Another full stack in the same page |

## S4 · Hand over the kitchen

A new cook, including someone working in a later chat, may arrive with only [the repository](https://github.com/xasmodeanx/kitchen). Their first job is to establish what the diner receives. They read the [recipe](RECIPE.md), recreate the meal from the editable ingredients, compare it with the serving kept in the repository and check the live table separately. They try a bite, inspect the cut and check the finish for that dish. For maple they order seconds.

**If the previous cook stopped midway.** The editable recipe, the packaged page and the live lunch can differ. Keep all three intact. Identify which version diners can reach and which changes are visible in the checkout. A fresh clone cannot reveal unpublished work on another device. If the live page cannot be checked, record that uncertainty. Follow the [recovery guide](AGENTS.md#serve-and-recover) before trying to serve anything again.

The handover succeeds when a cook can reproduce the served meal and explain the evidence without the original conversation. If versions disagree, leave the discrepancy and the next safe check visible until they agree. A later change carries its updated recipe and checks with it.

## S5 · Honey pancakes on hold

A solo diner in a hurry chooses the house stack with honey already on top in place of maple syrup. Location is unimportant for this visit. The diner can eat at most **one stack per meal**. A pause halfway through breakfast leaves the same meal in progress. Finishing it ends that meal without seconds. The diner can order another stack at a later meal.

**The order is paused before cooking.** A new cook should be able to [read back the order](REQUIREMENTS.md#s5--honey-order), explain the difference between continuing breakfast and ordering at a later meal, and identify what remains undecided. Wait for the diner to resume. S1’s fresh page and S3’s refill describe maple. Neither defines a new honey meal.

## S6 · A cold lunch

A diner wants something different from pancakes. On a green tablecloth sits one cold turkey and avocado sandwich, cut diagonally into two triangles. The diner picked sourdough, oven-roasted turkey, Havarti, avocado and garlic aioli. The cook picked sea-salted kettle chips and a dill pickle spear. This [order](REQUIREMENTS.md#s6--turkey-and-avocado-lunch) is in planning.

Imagine starting with a chip, biting into the pointed end of one half and turning the plate to see the fresh cut. The other half stays whole. The diner can put the device down and pick up where they left off while the page stays open. Finishing the sandwich still leaves any uneaten sides. Whichever food goes last, the empty plate ends this lunch without seconds.

A diner with a saved copy can eat offline. What happens on reopening is [still to decide](ARCHITECTURE.md#s6--lunch-options). The cook keeps the original pancake link working for anyone who came back for maple.

## How we know

| Situation | What to look for | Paired checks |
| --- | --- | --- |
| S1 | A recognizable, reachable plate | T001 and T002 |
| S2 | Intentional bites, visible consequences and inspection without losing food | T003–T006 and T009 |
| S3 | A clean plate and a complete second serving | T007 and T008 |
| S4 | Reproducible lunch and an accurate handover | T010 and T011 |
| S5 · Paused | Recover the choices, limit and unresolved decisions | [T012–T015](VERIFICATION.md#s5--honey-acceptance-plan) · No serving yet |
| S6 · Planning | Choose bites across the whole lunch, pause and finish once, including offline | [T016–T028](VERIFICATION.md#s6--lunch-acceptance-plan) · Unbuilt |

The [audience](AUDIENCE.md) and [voice](VOICE.md) guides explain what each person sees or hears. The [requirements](REQUIREMENTS.md) state the promises. The [verification record](VERIFICATION.md) distinguishes tested outcomes from observations and open questions. The [constraints](CONSTRAINTS.md) explain what could prevent a diner or cook from completing the journey.
