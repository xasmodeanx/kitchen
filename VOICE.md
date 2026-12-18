# How the kitchen speaks

The cook is a warm host. Let the plate carry the joke. Use short, literal actions where a mistaken tap would change the meal. Keep troubleshooting calm and specific. The [audience guide](AUDIENCE.md) explains what each person can perceive.

## At the table

| Situation | Current cue and intended reading | What to challenge in review |
| --- | --- | --- |
| S1 · Arrival | **Warming the griddle…** suits a short wait. The cream title, golden accent and dark table leave the food in focus. | Once graphics fail, a loading joke becomes misleading. Show the problem and a possible recovery. Check the narrow view without the description. |
| S2 · Choosing | **Take a bite** requests a mouthful. **See layers** changes the view. The hint explains how to pick a spot and turn the dish. | “Try it” could mean inspect or consume. Distinguish the actions by name as well as color. A rim tap, drag or canceled gesture deserves no success announcement. |
| S2 · Looking again | **Restack** brings the layers together. **Reset view** returns to the opening angle. | “Start over” would suggest the food comes back. Keep cuts legible from the side. With reduced motion, judge the settled result. |
| S3 · Last bite | **Seconds?** replaces **Take a bite** on the same control. The empty plate and changed description mark completion. | Offering seconds earlier would make it unclear whether another bite discards the remainder. Keep focus usable as actions change. |
| S4 · Handing over | The README can tell the story. Operational guidance names the exact action, observed result and limits. | Keep private conversation and process out of the public copy. Distinguish a successful local build from a verified serving. |

**[S5 · Order on hold](CONOPS.md#s5--honey-pancakes-on-hold).** Keep the readback brief and use the diner's words. Offer suggestions as choices. Ask one question at a time and carry forward settled answers. If work resumes, check that the dish description and accessible text both identify honey. Make it clear when the [one-stack meal](CONSTRAINTS.md#portion-limit) is finished. A separate meal can have a fresh stack. Check what the primary control, description, canvas label and announcement each suggest and where focus lands. In short landscape, the description can disappear. The final words and controls remain open.

**[S6 · Lunch in planning](CONOPS.md#s6--a-cold-lunch).** Call it a cold turkey and avocado sandwich. Let the cut faces show the filling against the green cloth. A chip can be the first bite or the last. Save the clean-plate message for the last food, even if both triangles went long ago. Check that the action, focus, description and announcement agree in short landscape and offline. Listen for a stale pancake prompt or refill offer after a fast final tap. See [T025 and T026](VERIFICATION.md#s6--lunch-acceptance-plan). Exact words and controls remain open.

## Listen as well as look

For maple, the [entry page](src/index.html) supplies the initial description. [The viewer](src/kitchen.js) updates the status region after an action. An ordinary bite produces a count, the final bite reports the empty plate and next action, and refill reports a fresh stack. Resizing after a graphics interruption must leave the recovery message available.

**Current limitation.** During partial eating the canvas label still describes the original ingredients. The bite count cannot tell a listener which toppings are left. Do not infer screen-reader usability from a DOM assertion. Before changing accessible copy, compare what a listener can know with what someone looking at the plate sees. Ask whether the listener needs more information. If feedback is ever delayed, check it still describes the current serving when delivered.

## Review the next dish

Show a reader the actual experience without an explanation. Ask what happened, what they would do next and what they expect to survive a reset. Follow the diner through an interruption and the agreed finish. Check seconds for maple. For honey, [T015](VERIFICATION.md#s5--honey-acceptance-plan) covers continuing the meal and ordering at a separate later meal. Try the [browser plans](tests/qa-browser/README.md) with and without motion. Record where an interpretation came from and whether the reader had prior cues. The quoted labels above describe this meal. Suggested counterexamples are editorial guidance.
