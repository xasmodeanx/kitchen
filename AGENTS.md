# Kitchen notes for the next cook

## Where we are

The first meal is complete. [Eat it here](https://xasmodeanx.github.io/kitchen/). The current goal is to keep one reproducible recipe in **xasmodeanx/kitchen**, working on **main**. The maintainer can stop once a clean checkout reproduces the serving, the meal checks pass and the live bytes match. There is no queued feature or automatic publishing task.

For a fresh start, clone [the kitchen](https://github.com/xasmodeanx/kitchen) and open the repository root. The default branch contains the editable recipe and the served file.

1. Start with the [README](README.md). Read the [Concept of Operations](CONOPS.md) for who does what, the [constraints](CONSTRAINTS.md) for limits and the [recipe](RECIPE.md) for the design.
2. Check `git status -sb`, `git remote -v` and `git log -1 --oneline`. Verify the intended checkout and compare the remote before any write. Preserve other edits. A saved HTML file is enough to eat. A clone is the editable kitchen.
3. Read the affected [promises](REQUIREMENTS.md) and [checks](VERIFICATION.md). Reproduce the current serving before changing it. A mismatch is a reason to compare the two versions before replacing either.

## Make one change

From the repository root, with Node.js available, run the local checks.

```sh
node --check build.cjs
node --check src/bites.js
node --check src/food.js
node --check src/kitchen.js
node --test src/bites.test.cjs
node build.cjs --check
git diff --check
git diff --cached --check
```

Open `src/index.html` to work on the editable version. Run `node build.cjs` to write `dist/Breakfast.html`. This local preview is ignored by Git. Check it with `node build.cjs --check dist/Breakfast.html`. For a meal change, expect the old root comparison to differ until you deliberately replace the serving.

**Keep the record with the change.** The person changing the meal owns the matching notes and tests in that same change.

| What changed | Update and check |
| --- | --- |
| Ingredients, scale, appearance or cutting | Edit the recipe and relevant tests. Inspect a whole serving, overlapping cuts, the empty plate and seconds. |
| Controls, audience, interruptions or recovery | Update the affected [CONOPS](CONOPS.md) scenario first. Reconcile the README, recipe cues and verification links using the same scenario ID. Try touch, keyboard and the affected failure path. |
| Purpose, limits or promised outcome | Agree on the change first. Revisit the affected scenario and constraints, preserve the requirement ID for the same need, add a new ID for a different one and pair each with a check. Keep replaced decisions in Git. |
| Tooling, browser library or hosting | Record versions, licenses and the reason. Verify the clean build, offline replay and served bytes. Recheck shader markers when Three.js changes. |
| New work or pause | Update **Where we are** with the outcome, what is done, remaining checks and the next safe step. Record actual results and gaps in verification. |

## Serve and recover

GitHub Pages serves the root of `main`. Pushing here makes every tracked file public and may change lunch immediately. Check the exact diff and outgoing history for private data and unrelated files. Keep recordings, credentials, local notes and test profiles out of the repo. A request to discuss or test a meal alone gives no publication permission.

For an authorized meal update, review the preview and replace root `index.html` with those exact bytes. Keep `.nojekyll`. Rerun the root comparison and meal checks. For documentation alone leave the serving untouched. Before pushing, check the current remote tip, reconcile any divergence and use a normal fast-forward push. Afterward confirm the remote commit and verify the page separately. A push receipt alone cannot tell you what a diner sees.

To confirm delivery, download the Pages URL into a **new disposable file**. Run `node build.cjs --check path/to/download.html` and exercise the live page. Record the result against the tested serving. If interrupted, compare the remote and live file before retrying. If the site is stale, check Pages status, branch and path first.

If a release breaks lunch, identify the last good serving in [verification](VERIFICATION.md) and Git. Recover the matching source and HTML together in a separate checkout and repeat the checks. With authority, revert only the offending changes in a new commit, retaining unrelated work. Never overwrite a newer remote or rewrite shared history. Older saved copies continue to work independently.
