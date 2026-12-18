# Kitchen notes for the next cook

Start with [the menu and story](README.md) and [current work](ROADMAP.md). [The public kitchen](https://github.com/xasmodeanx/kitchen) currently works on **main**. A saved HTML file is enough to eat. A clone is the editable kitchen.

1. Check `git status -sb`, `git remote -v` and `git log -1 --oneline`. Verify the intended checkout and compare the remote before any write. Preserve other edits. Reproduce the current serving before replacing anything.
2. Read the affected [scenarios](CONOPS.md), [limits](CONSTRAINTS.md), [audience](AUDIENCE.md) and [voice](VOICE.md). Follow the [promises](REQUIREMENTS.md) into the [architecture](ARCHITECTURE.md), [recipe](RECIPE.md) and [evidence](VERIFICATION.md).
3. **Give every meal the same care, including a quick lunch.** Follow [the next order](ROADMAP.md#when-the-next-order-arrives). Plan before building. Reuse records that still fit. Check the result independently and keep the plan, decisions, recipe, tests and actual evidence current in the same change.

**Cook to the requirements.** Read the order in [REQUIREMENTS.md](REQUIREMENTS.md) before consulting a recipe. If any preparation note conflicts with an order or constraint, pause and resolve the conflict with the diner. Another cook can choose a different technique. Check the outcome against the corresponding acceptance criteria. Rows marked **Deferred** await implementation. Check the [roadmap](ROADMAP.md) for the stage of each order. S6 lunch planning is active. S5 honey pancakes remain on hold. When work is authorized and implemented, update both tables together with design, source, checks and evidence.

## Local checks

From the repository root with Node.js available, run

```sh
node --check build.cjs
node --check src/bites.js
node --check src/food.js
node --check src/kitchen.js
node --test src/bites.test.cjs tests/records.test.cjs
node build.cjs --check
git diff --check
git diff --cached --check
```

Open `src/index.html` to try the editable version. Run `node build.cjs` to write the ignored preview `dist/Breakfast.html`. Compare it with `node build.cjs --check dist/Breakfast.html`. For a meal change, expect the old root comparison to differ until you deliberately replace the serving. Investigate any unexplained mismatch. Follow the [browser plans](tests/qa-browser/README.md) and record which checks actually ran.

| What changed | Update and check |
| --- | --- |
| Ingredients, scale, appearance or cutting | Update the recipe and affected design, tests and visual criteria. Inspect a whole serving, overlapping cuts, the empty plate and the agreed finish. Test seconds for maple. Use T015 for the honey order if it resumes. |
| Controls, audience, interruptions or recovery | Start with the matching scenario. Reconcile the guides, README, design and checks. Try touch, keyboard and the affected failure path. |
| Purpose, limits or promised outcome | Agree on the change first. Preserve the ID for the same need, add a new ID for a different one and pair each with a check. Preserve the prior decision and reason. |
| Tooling, library or hosting | Follow [sustainment](SUSTAINMENT.md). Verify the clean build, offline replay and served bytes. |
| New work, delivery or pause | Update the roadmap and dated evidence. Record the outcome in the [history](CHANGELOG.md) and any new serving in the [release record](RELEASE.md). Leave the next safe action and trigger. |

## Serve and recover

GitHub Pages serves the root of public main. A push makes every tracked file public and can change lunch immediately. Keep credentials, personal context, browser profiles and private notes outside Git. A request to discuss or test a meal alone gives no publication permission.

Follow [serving and recovery](RELEASE.md) for authorization, review, fast-forward delivery, live verification and rollback. On interruption compare the remote and the live file before retrying. A documentation change leaves the serving untouched.
