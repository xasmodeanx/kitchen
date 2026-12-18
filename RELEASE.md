# Serving and recovery

## Reference serving · 2026-12-18

| Item | Recorded value |
| --- | --- |
| Public table | [The Kitchen](https://xasmodeanx.github.io/kitchen/) from the root of [public main](https://github.com/xasmodeanx/kitchen/tree/main) with `.nojekyll` |
| First edible page | `36906ca3dd530505ad071f26e5d323db500dd78b`, page only |
| Rebuildable reference | `049a08ef17642efd472a4576efc427459512dc43`, first matching editable source |
| Current serving identity | `index.html`, 772,006 bytes, SHA-256 `7bc4aa6697d23baca22b73c15bf3893f756569a733ef8dd75649657b0c46da65` |
| Verified deployment · 2026-12-18 | Pages reported `882262664c854ec3f5c49231e656509146f20476` built. The downloaded HTML matched the recorded hash. |
| Compatibility | WebGL browser, local file or HTTPS. A new load restores the full maple plate. Existing downloads remain independent. |
| Review scope | The documentation and replay baseline preserves the file and its editable runtime inputs. See [verification](VERIFICATION.md) for test conditions and limits. |

Use the [change history](CHANGELOG.md) for what changed, Git for the commit under review and the served hash for what diners received. Later documentation commits may have the same page identity. Keep exactly one row labeled **Current serving identity** for the tracked root page. When replacing that page, relabel the previous row **Earlier serving identity** and include the new current row in the same change. Append a new record for a changed serving with the date, source revision, deployed commit once known, file hash, compatibility, evidence and last good recovery point. A candidate is pending until the public check succeeds.

## Before publication

1. Check the checkout, account, intended repository, branch, visibility and current authority. Compare local and remote tips. Preserve pending edits. Confirm whether the change affects service, existing links or saved editions.
2. Follow the [local checks](AGENTS.md#local-checks) in a clean copy of the exact candidate. For a meal change, compare the editable page, the new preview and previous serving. Inspect all affected interactions and run the [browser plans](tests/qa-browser/README.md). Record misses, unavailable targets and unresolved regressions.
3. Only for an authorized meal update, replace the root page with the reviewed preview. Check its exact bytes with `node build.cjs --check`. For records or tests alone, verify the root file is unchanged. Check all new, modified and removed files, licenses and every outgoing commit for private material. Get independent review of the actual changes and evidence.
4. Confirm the remote still has the checked base. Publish only the reviewed commit by normal fast-forward under the current agreement. There is no automatic release job in this repository. A push to the publishing branch can immediately affect visitors.

## Verify delivery

The refill steps here and in the rehearsal apply to the maple serving. If [S5](CONOPS.md#s5--honey-pancakes-on-hold) advances to delivery, use [T015](VERIFICATION.md#s5--honey-acceptance-plan) for its finish and subsequent meal.

Confirm the remote commit separately from the Pages build. Wait for the intended build, then download the page to a new disposable file outside the checkout. Compare it with `node build.cjs --check path/to/download.html`. Visit the public URL in a fresh browser and try an intentional bite, empty plate and seconds. Check a returning visit separately for a changed serving.

If the connection drops, first determine whether the commit arrived. If the build or page is stale, check the Pages source, build revision, cache and actual bytes before retrying. Preserve the candidate and observed result. An unavailable live check leaves delivery unconfirmed.

## Rollback and rehearsal

Keep a last-good checkout and an older saved HTML file. In a disposable directory, simulate a failed update by changing one editable ingredient without replacing the page. The comparison should fail. Restore that ingredient from the recorded tree, rebuild, compare, then replay eating and refill. Open the old download separately. For changed hosting paths, try both old and new URLs. This rehearsal cannot establish that a live rollback occurred.

If a published change breaks the meal, identify the exact bad commit and the matching last-good source and page. Check for later work. With explicit authority, restore only the affected files in a new reviewed commit. Keep required third-party notices. Check again from a clean checkout and confirm the public file as above. Leave shared history intact. Record what diners encountered, the affected interval if known, cause, recovery and preventive check.
