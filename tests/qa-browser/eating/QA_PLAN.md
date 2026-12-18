# Eating · S2 and S3

Use both [local runners](../README.md). Coordinates below are CSS pixels from the top left of a 390 × 844 window at the opening camera. Reload between independent sequences.

| Check | Exercise | Expected evidence |
| --- | --- | --- |
| KIT-REQ-003 · T003 | Drag from (193,490) to (193,370). Tap (183,571), then (183,545). | Rim tap leaves the count empty. Adjacent food gives bite 1. Inspect the location of the missing food separately. |
| KIT-REQ-004 · T004 | Tap (175,550), then (217,537) at the opening angle. Show layers and review `first` and `overlap`. Inspect low, overhead and separated views. | Interior crumb follows all four cut edges. No old wall crosses the union. The field test checks the outline separately. |
| KIT-REQ-005 · T005 | On a fresh plate tap (199,460) and then (84,575). Compare `butter` and `berries` with the opening. Inspect a front drip in `first`. | Butter goes with its bite. Affected fruit and glaze disappear. Unaffected fruit remains supported. A count alone cannot prove this. |
| KIT-REQ-006 · T006 | Compare a normal-motion bite with reduced motion. Watch the motion in real time and check the settled crumbs. | Loose pieces land on the plate or appear settled immediately. Their positions can vary. Still images cover the end state only. |
| KIT-REQ-007 · T007 | After a partial meal, focus the primary action and press Enter repeatedly. Try Space manually as well. | Remaining food diminishes, no final speck blocks completion, plate is bare, layer action disappears and the primary action offers seconds. |
| KIT-REQ-008 · T008 | Choose seconds by touch. Repeat using only keyboard manually. | A full serving, top garnishes, opening view and actions return. The first runner compares the touch refill to the opening pixels in the same session. |
| KIT-REQ-009 · T009 | After one bite drag away and back, pinch and cancel, cancel a separate touch, lift layers and reset. | The extended replay compares the count and the settled plate crop before and after. Inspect cuts while separated. |

**Regression to retain.** Testing only edible meshes allowed a ray through the raised rim to hidden syrup. The blocked tap failed before the correction and passed after adding ceramic and both bands. The nearby positive tap rejects a fix that disables all eating. Re-establish both targets visually if framing changes.

Check the status region after an ordinary bite, completion and seconds. A count, a clean plate message and a refill message are distinct. Check speech and focus on an actual assistive setup before claiming that experience.
