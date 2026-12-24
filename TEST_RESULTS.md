# Verification — December 24, 2026

- Node 24.24.0: **12/12 passed** using npm test.
- HTTP tests exercise the actual service and SQLite through the public application API, validation, deduplication, stage transitions, quote, booking conflicts, server restart persistence, and completion.
- Static showcase test exercises the localStorage adapter through a synthetic storage implementation including intake, qualification, quote, booking, repeat storage instance, conflict and completion.
- Node syntax validation passed for the generated app and request scripts.
- Automated UI end-to-end test included, but cloud Chromium binary was unavailable and its download returned HTTP 403; local cloud browser could not reach loopback. The managed Site preview was then available through its supported preview route. Real Chrome UI validation passed: submit synthetic Casey Showcase request, qualify it, enter $420 quote, book Dec 26 at 14:30, reload, verify the booked record and amount, search the requests table, and initiate CSV download. Desktop screenshot visually checked. No automated browser-suite or real mobile-device pass claimed.
- Public showcase is browser-local and separate from the local real HTTP/SQLite backend. No production customer records, payment, email or SMS used.

- Private cloud deployment succeeded. Signed-out browser reached the expected sign-in screen; it did not see the deployed app due to owner-only access. Initial connector upload was denied; the release was subsequently prepared as a separate GitHub repository.

## Landing page release
- Rebuilt original public showcase with product landing, dashboard.html, and customer portal. 12/12 automated tests still pass. All local static links resolve; browser replay verified landing → request portal → workspace → product overview. Desktop landing reviewed visually.
