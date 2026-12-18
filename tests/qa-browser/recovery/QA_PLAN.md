# Recovery · S1, S2 and S4

Use [the extended replay](../README.md). Keep an offline copy of the reference serving. Only inject failures in disposable local sessions.

1. **KIT-REQ-009 · T009.** Take a bite and interrupt a second touch before release. Reset the view and compare the partly eaten plate and count. Resizing or returning to the same loaded page must not restore food. Reload starts a fresh plate. Bite the same spot again and check for bite 1.
2. **Graphics interruption.** With food partly eaten, start rotation and force context loss using `WEBGL_lose_context`. Resize to 740 × 360. Look for the reload message after pending frames settle. Verify the controls stay disabled. Inspect `interrupted.png` for actual legibility. The DOM check can pass when the words are almost invisible. See [KIT-GAP-01](../../../ROADMAP.md#open-work).
3. **Return.** Resize back to portrait and reload. Expect cleared status and a fresh plate accepting a first bite. An unavailable loss extension leaves the injected case blocked.
4. **No graphics.** Start a separate browser with WebGL disabled. Expect an explanation mentioning WebGL and disabled actions. Inspect `unavailable.png`. This exercises startup failure separately from losing graphics while eating.
5. **KIT-REQ-010 · T010.** In a clean disposable copy run [the rebuild and drift exercise](../../../RELEASE.md#rollback-and-rehearsal). Expect exact equality before changing an ingredient, failure on drift and equality after restoration. Try opening the older saved file without networking.
6. **KIT-REQ-011 · T011.** Use the [handover exercise](../../../SUSTAINMENT.md#handover-exercise). Give a reader a source versus serving discrepancy and ask what a diner actually receives and what is safe to do next. Record uncertainty when the live edition is unreachable.

For a proposed contrast correction, repeat the graphics case in portrait and landscape and inspect both the normal page and the failed canvas. Keep the original low-contrast capture and input fingerprint privately. A change to the message alone does not demonstrate legibility.
