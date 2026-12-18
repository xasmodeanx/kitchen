# Kitchen roadmap

## Where we are

**Goal** · A diner can return for the same meal and another cook can reproduce it without the original conversation.

**Current phase · Plan the cold lunch.** The [sandwich order](REQUIREMENTS.md#s6--turkey-and-avocado-lunch) is agreed. Design choices remain open. Planning ends when the diner agrees how to reach lunch, what happens on return and how to judge the result. No lunch build exists.

**Keep lunch reproducible.** The maple pancakes are served. The [serving](RELEASE.md) is unchanged since `36906ca`. The [history](CHANGELOG.md) tracks the editable recipe and its evidence on `main`. The [honey pancake order](REQUIREMENTS.md#s5--honey-order) is on hold at the diner’s request. A future meal gets the same care even if it is small, playful or made directly on the working main branch.

| Outcome | How we decide it is ready | Position |
| --- | --- | --- |
| Plan the new lunch | [S6](CONOPS.md#s6--a-cold-lunch) and [T016–T028](VERIFICATION.md#s6--lunch-acceptance-plan) cover the order, interruption, last bite and offline use. | Planning only. See the steps below. |
| Serve a lifelike plate | A diner can open it and recognize the food from several angles. | Shipped. T001 records a visual judgment. T002 covers the table. |
| Let the diner eat | Select a bite, inspect the cut, finish and get seconds. | Shipped. T003–T009 cover the journey. See the [known limits](VERIFICATION.md#limits). |
| Hand over the kitchen | Another cook can find the intent, rebuild from a clean clone, verify the served file and replay the meal. | T010–T011 and the [handover exercise](SUSTAINMENT.md#handover-exercise) are the exit checks. Recheck after every relevant change. |

**Next action.** Agree how to reach lunch. Recommend a separate, downloadable lunch page alongside the current maple link. Then settle what reopening a partially eaten lunch means.

**Honey stays on hold.** Wait for the diner to resume [S5](CONOPS.md#s5--honey-pancakes-on-hold). The limit is **one stack per meal**. The current handover succeeds when a cook can distinguish a continuing meal from a later order and find [T015](VERIFICATION.md#s5--honey-acceptance-plan). On resumption discuss [menu placement and how to start a new meal](ARCHITECTURE.md#s5--open-design-questions) before choosing a design. A fresh human reading, physical Android, native Windows and screen-reader trials remain open evidence. They matter before claiming those experiences are verified. No additional feature or publication follows from this list.

## S6 · Lunch plan

One cold sandwich cut diagonally, one helping of kettle chips and one dill pickle spear on a green tablecloth. Close the meal after the last item, with no seconds. The [order](REQUIREMENTS.md#s6--turkey-and-avocado-lunch) and [portion limit](CONSTRAINTS.md#lunch-portion) guide the work. The steps after planning depend on approval to build.

| Step | Work | Ready when |
| --- | --- | --- |
| 1 · Agree the experience | Choose between the [serving and return options](ARCHITECTURE.md#s6--lunch-options). Walk through a partial lunch and the finish. | The diner agrees on access, interruption, reopening and the acceptance plan. |
| 2 · Plate the order | Reproduce maple first. Review KIT-GAP-01 before visual changes. Compose lunch in Three.js and record its own recipe. | T016–T022 match the order from several angles on phone and desktop. A fresh viewer can identify the meal and setting. |
| 3 · Eat in any order | Check KIT-GAP-03 against the actual shapes before sharing bite logic. Exercise the viewer, controls and feedback, including KIT-GAP-02. | T023–T026 and T028 pass with a side last and with a triangle last. Inspect cuts, missed taps, reset and the final keyboard action. |
| 4 · Pack and verify | Add lunch checks to the [browser index](tests/qa-browser/README.md) and keep the maple runners. Rebuild both meals, compare each file and independently review the experience and evidence. | T027 passes with just the saved file. T010 and T011 cover the new meal. Maple still opens and offers seconds. Record any open limits before a separate release decision. |

## When the next order arrives

1. **Understand the order.** Ask about the occasion if it matters. For each limit, establish who it covers and when it applies. Offer menu ideas if helpful. Let the diner choose the dish and discuss who else is at the table. Record who wants the experience, what they should be able to do, when they are finished and what can interrupt them. Give a new situation a stable scenario ID in [CONOPS](CONOPS.md). Reuse an existing one when the use is the same.
2. **Check feasibility.** Identify which [limits](CONSTRAINTS.md), [audiences](AUDIENCE.md) and [voice choices](VOICE.md) apply. State what changes for existing meals. Ask the owner about any new purpose or loss before committing to it.
3. **Plan before cooking.** Explore the options and trade-offs together. Read back the order and agree what success looks like before cooking. Update this plan with the agreed outcome, current activity, open decisions, risk to prior meals and an observable exit. Link promises, design options, the chosen recipe and individual checks. Agree how diners will reach each serving before changing the existing URL.
4. **Try the meal.** Exercise normal use, an interruption and a return visit. Compare affected earlier dishes. Seek an independent check of both the experience and the records. Update the [change history](CHANGELOG.md) and [release evidence](RELEASE.md) for what was actually served.

Record each phase by outcome. Use Git revisions and page fingerprints to identify attempts. At a pause, record what remains, who can resolve it and the event that resumes it here. See [sustainment](SUSTAINMENT.md) for review triggers. A new order is the time to consider shared mechanics, menu navigation or new hosts.

## Open work

| Item | Impact and current disposition | Owner, trigger and close check |
| --- | --- | --- |
| KIT-GAP-01 · Graphics recovery readability | A forced context loss followed by a landscape resize leaves the pale reload message almost invisible against a white canvas in the tested browser. The controls disable and reloading works. Serving preserved during this documentation update. | The next cook should raise this before the next visible change. Recommend a reliably dark fallback behind the message. With approval, replay [recovery](tests/qa-browser/recovery/QA_PLAN.md) before and after, verify legibility in both orientations and check normal rendering. |
| KIT-GAP-02 · Description after partial bites | The original canvas description persists. Bite announcements convey a count. What listeners need about the remaining meal is unresolved. | Experience reviewer at the next accessibility review. Try an actual screen reader with a diner before agreeing on any new description. |
| KIT-GAP-03 · Recipe coupling | A different dish could exceed the bite field or need a different finish rule. | Cook planning the next dish. Compare its geometry and interaction against [D3](ARCHITECTURE.md#d3--cut-and-dress) and replay both meals before sharing mechanics. |

These are decisions to revisit. The honey order is paused after discovery. The sandwich is in planning. No implementation is scheduled.
