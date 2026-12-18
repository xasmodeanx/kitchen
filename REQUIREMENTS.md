# What makes this lunch

**Start with the order.** Use the applicable requirements and their [acceptance checks](VERIFICATION.md) to decide whether a meal meets the diner's needs. The [recipe](RECIPE.md) describes one way to make the maple serving. Other cooks can choose a different method.

## S6 · Turkey and avocado lunch

**Order agreed · 18 December 2026.** [Planning](ROADMAP.md#s6--lunch-plan) is underway. **Deferred** on these rows means the build awaits approval. The cook chose both sides at the diner's invitation. The [portion limit](CONSTRAINTS.md#lunch-portion) applies to the whole lunch. See the [scenario](CONOPS.md#s6--a-cold-lunch) and [acceptance plan](VERIFICATION.md#s6--lunch-acceptance-plan).

| ID | Requirement | In plain English | Why it matters |
| --- | --- | --- | --- |
| KIT-REQ-016<br>Deferred | Each lunch shall include one sandwich of thinly sliced oven-roasted turkey, Havarti, avocado and garlic aioli between two thick slices of fresh sourdough. | Make one turkey and avocado sandwich with the chosen cheese, spread and bread. | These are the diner’s choices for the sandwich. |
| KIT-REQ-017<br>Deferred | The kitchen shall serve the sandwich cold. | Make it a cold deli sandwich. | The diner chose cold when offered a hot or cold lunch. |
| KIT-REQ-018<br>Deferred | The sandwich shall arrive cut diagonally from corner to corner into two triangular halves. | The two triangles are ready to eat. | The diner chose a diagonal cut over a straight cut or a whole sandwich. |
| KIT-REQ-019<br>Deferred | The plate shall include one helping of sea-salted kettle chips. | Serve a portion of kettle chips alongside the sandwich. | The cook chose a crunchy side to go with the creamy filling. |
| KIT-REQ-020<br>Deferred | The plate shall include one dill pickle spear. | Put a single lengthwise spear on the side. | The cook chose a tart contrast to the avocado and Havarti. |
| KIT-REQ-021<br>Deferred | The diner shall see the plate on a green tablecloth. | The green cloth should be visible around the plate. | The diner specifically chose where to eat lunch. |
| KIT-REQ-022<br>Deferred | The three-dimensional lunch shall look lifelike from different viewing angles. | The sandwich and sides should look convincing as the diner looks around. | The diner wants the same realism as the house breakfast. |
| KIT-REQ-023<br>Deferred | The diner shall be able to choose bites from either sandwich half, the chips and the pickle in any order. | Start with a chip, the pickle or either triangle and switch freely. | A diner should be able to eat everything they ordered at their own pace. |
| KIT-REQ-024<br>Deferred | When a bite leaves part of a sandwich half, the new edge shall show the bread and filling at the chosen spot. | See inside the triangle after a partial bite. | A missing chunk should reveal the inside of the food. |
| KIT-REQ-025<br>Deferred | The diner shall be able to finish the entire lunch and leave an empty plate. | Every remaining piece can be finished, even the last chip. | An untouched side belongs to the meal and tiny scraps must never strand the diner. |
| KIT-REQ-026<br>Deferred | The kitchen shall provide no seconds of any item during this lunch. | No refills of the sandwich, chips or pickle during the meal. | The diner declined seconds for this order. |
| KIT-REQ-027<br>Deferred | The diner shall be able to eat the saved lunch without a network connection. | Take lunch along and finish it offline. | The kitchen’s portable meals should work away from the site. |
| KIT-REQ-028<br>Deferred | The diner shall be able to inspect a partly eaten lunch without changing the remaining portion. | Look around or reset the view and keep the same food. | The diner may pause to inspect a cut or decide what to eat next. |

The kitchen keeps the existing maple serving and its seconds. Reuse the handover expectations in KIT-REQ-010 and KIT-REQ-011 for lunch. The [serving path and handling of a reopened meal](ARCHITECTURE.md#s6--lunch-options) are open. No earlier test proves a lunch outcome.

## S5 · Honey order

**Deferred · 18 December 2026.** The diner chose the food and set the [portion limit](CONSTRAINTS.md#portion-limit), then paused before cooking. Deferred means the work is on hold. No honey meal is available. The diner was alone for this order.

| ID | Requirement | In plain English | Why it matters |
| --- | --- | --- | --- |
| KIT-REQ-012<br>Deferred | The dish shall include a stack of four buttermilk pancakes with two pats of salted butter, blueberries and mint. | Keep the house stack and its garnishes. | The diner chose the house pancakes and changed the topping. |
| KIT-REQ-013<br>Deferred | The stack shall have honey on top when first presented to the diner. | Serve it ready to eat with the honey already on it. | The diner chose this over pouring honey at the table. |
| KIT-REQ-014<br>Deferred | The serving shall contain no syrup. | Leave syrup off the pancakes and the plate. | Honey replaces the original maple syrup completely. |
| KIT-REQ-015<br>Deferred | The kitchen shall serve this diner at most one stack of pancakes per meal. | No seconds during the same meal. The diner can order a stack at a later meal. | The diner has room for one stack at a time. |

If S5 resumes, retain the lifelike plate (KIT-REQ-001), Pages access (KIT-REQ-002), chosen bites (KIT-REQ-003), visible cuts (KIT-REQ-004), topping removal (KIT-REQ-005), crumbs (KIT-REQ-006), empty plate (KIT-REQ-007), inspection (KIT-REQ-009), reproducibility (KIT-REQ-010) and current records (KIT-REQ-011). KIT-REQ-015 governs the portion in place of the maple refill in KIT-REQ-008.

**Scope of the limit.** Continuing the same meal after an interruption counts the original stack. A separately requested later meal starts its own count. How the diner communicates that choice and where honey belongs on the menu are [open design questions](ARCHITECTURE.md#s5--open-design-questions).

## S1–S4 · Served maple pancakes

The diner asked for lifelike Three.js food, a seat on GitHub Pages, a way to eat and a recipe another cook can maintain. The house recipe offers optional seconds. The original inspection-only plate is preserved in history. See [operational scenarios](CONOPS.md), [recipe and design](RECIPE.md), [limits](CONSTRAINTS.md) and [paired checks](VERIFICATION.md).

| ID | Requirement | In plain English | Why it matters |
| --- | --- | --- | --- |
| KIT-REQ-001 | The dish shall look like a freshly plated stack of buttermilk pancakes from different viewing angles. | The food should remain convincing when turned. | The diner wants lifelike food. |
| KIT-REQ-002 | The diner shall be able to open the meal on GitHub Pages. | Follow a link to the table. | This is the agreed place to return for lunch. |
| KIT-REQ-003 | A tap or click on an edible part of the dish shall take a bite at the selected location. | Choose your own mouthful. | A display alone left the diner hungry. |
| KIT-REQ-004 | The remaining pancakes shall show their interior along the edge of a bite. | Inspect the crumb where food was removed. | A flat cutout breaks the illusion. |
| KIT-REQ-005 | A bite shall remove all affected toppings (the selected garnish group and any glaze covering the bitten area). | The selected garnish and the glaze covering the bitten area go with the bite. | Floating glaze or fruit spoils the effect. |
| KIT-REQ-006 | A bite before the last shall leave crumbs on the plate. | Each mouthful leaves a few traces. | Crumbs make the result of a bite visible. |
| KIT-REQ-007 | The diner shall be able to finish the meal with an empty plate. | Clear the last scraps too. | Tiny leftovers should never prevent completion. |
| KIT-REQ-008 | The diner shall be able to request a full new serving after finishing. | Choose seconds at the empty plate. | The meal is meant to be repeatable. |
| KIT-REQ-009 | The diner shall be able to inspect a partly eaten serving without changing how much remains. | Looking around preserves your bites. | A gesture meant to inspect the plate should not eat it. |
| KIT-REQ-010 | A maintainer shall be able to reproduce the served file from a clean copy of the recorded source. | Rebuild lunch from this repository alone. | A later chat may have no access to the original kitchen. |
| KIT-REQ-011 | The project record shall reflect the current meal after each change. | Keep the plan, recipe and checks in step with what is served. | A stale recipe can steer the next cook toward the wrong meal. |

## Reading these promises

[CONOPS](CONOPS.md) gives the operating context. S1 covers recognition and access, S2 covers choosing and inspecting, S3 covers finishing and seconds, and S4 covers the next cook. The diner asked for lifelike food on Pages, eating, repeat visits and a maintainable recipe. The specific experience of a cut, its toppings and crumbs are ways the first meal made eating visible. T001 uses [visual criteria](tests/qa-browser/dining/QA_PLAN.md) and a reviewer’s judgment. No pixel threshold establishes realism.

For the maple meal, edible targets include pancakes, syrup and garnishes. Scattered decoration, loose crumbs and the plate are excluded. A hit on a garnish takes the whole registered group. [The recipe](RECIPE.md) describes nearby toppings and the current cut. A particular cut radius, a single-file build and the threshold for clearing scraps are [design choices](ARCHITECTURE.md). A saved edition opens fresh. The current serving keeps no progress across page loads.

## Decision history

**18 December 2026 · S6.** A request for a different meal added KIT-REQ-016 through KIT-REQ-028. The diner chose a cold sandwich, its ingredients, cut, setting and no seconds. The kitchen carried forward lifelike 3D food, interactive eating with visible bite marks and offline use. The new order leaves S5 on hold and preserves the original maple promises.

On 18 December 2026 the initial house order changed to honey already on top with no syrup. KIT-REQ-012 through KIT-REQ-015 record that order separately. KIT-REQ-008 and T008 still describe the maple experience. Any change for other diners needs a separate decision.

**Correction · 18 December 2026.** At `59df6b3`, KIT-REQ-015 read “The kitchen shall serve this diner at most one stack of pancakes, ever.” That was the cook’s interpretation. The diner clarified **per meal**. The same ID, KIT-CON-04 and T015 now use the meal as the unit. The earlier lifetime interpretation and its test are superseded. No honey test had run.

The inspection-only plate at `96feaa6` did not meet the later request to eat. The edible serving at `36906ca` superseded that experience. The eleven promises were first recorded at `049a08e`. The four scenarios at `73d9ba6` made their context explicit.

The original eleven maple IDs remain in use. These clarifications preserve the served behavior and make the acceptance questions more precise.

- KIT-REQ-003 previously read “A tap or click on visible food shall take a bite at the selected location.” The new wording distinguishes edible targets from decoration. The near rim can block a hidden target.
- KIT-REQ-005 previously read “A bite shall remove the toppings it takes in.” The revision identifies what to look for on direct garnish and glaze cuts. Check nearby fruit and untouched toppings separately in T005.
- KIT-REQ-005 at `59df6b3` read “A bite shall remove the selected garnish and any glaze covering the bitten area.” The current wording makes the whole garnish group explicit. T005 still checks both effects.
- KIT-REQ-011 retains its original wording. T011 checks the plan, recipe and evidence against the meal as well as what a new cook can establish from the records. The [maintenance instructions](AGENTS.md) apply to every meal.

Keep the same ID when clarifying the same outcome. Record previous wording, decision, reason and affected checks. For a new need allocate a fresh ID. Keep a retired or superseded ID in history with the decision and replacement, if any. Obtain agreement before losing an existing capability.
