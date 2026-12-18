# What shapes the kitchen

These limits apply to the [operational scenarios](CONOPS.md). Review them when their basis changes.

| ID | Limit and basis | Affected work | Recheck when |
| --- | --- | --- | --- |
| KIT-CON-01 | The chosen table is GitHub Pages. The current site serves static files from the root of public main. Repository contents are public. | S1, S4 · KIT-REQ-002, KIT-REQ-010. Keep secrets and private working records outside the repo. | Changing the host, visibility, branch or release path |
| KIT-CON-02 | The requested medium is Three.js. The current renderer needs a working WebGL context. A browser can deny or lose it. | S1–S3 · KIT-REQ-001, KIT-REQ-003. Preserve a useful explanation when rendering stops. | Changing browser targets, materials or the renderer |
| KIT-CON-03 | The bundled [Three.js license](src/vendor/three.LICENSE) and [Fraunces license](src/vendor/fraunces.LICENSE) travel with redistributed assets. | S1, S4 · KIT-REQ-010. The build includes both notices. | Replacing or redistributing dependencies |

## Portion limit

**KIT-CON-04 · S5 only · 18 December 2026.** The diner set a maximum of one stack of pancakes, ever. This applies to that diner across visits. It is independent of today's party size. The house stack contains four pancakes. Only the diner can revise this limit.

[**KIT-REQ-015**](REQUIREMENTS.md#s5--honey-order) carries the limit into the order. Recheck it before applying the S3 refill or the S1 fresh start after a reload, interruption, device change or offline reopening. The current page cannot distinguish returning diners. Until the service decision is resolved, keep S5 on hold. See [T015](VERIFICATION.md#s5--honey-acceptance-plan).

## Packaging and dependencies

S1 also describes opening a saved edition without networking. The [single-file build](ARCHITECTURE.md#d5--reproduce-and-serve) is the current design for that use. Check a saved copy offline after changing dependencies or packaging. See the [dependency inventory](SUSTAINMENT.md#ingredients-supplied-by-others) for exact inputs.

The recipe uses Three.js 0.160.1 and the Latin 500 roman and 400 italic Fraunces fonts from Fontsource 5.2.5. These versions describe this serving. The classic Three.js build permits direct offline opening and prints a deprecation warning. A module migration must recheck that opening path and the shader hooks in [bites.js](src/bites.js).
