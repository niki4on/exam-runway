# Exam Runway

Enter an exam date and a topic list. Get a day-by-day study plan with spaced reviews (1, 3 and 7 days after first study), a final check in the last two days, tick-boxes, progress, a printable page and a calendar file (.ics).

Static page, no server, no account, no tracking. Plan and ticks are kept in the browser (localStorage).

- Open `index.html` (or the GitHub Pages link in the repo About box).
- Tests: `node tests/test_plan.js` (9 tests, no dependencies).
- `?today=YYYY-MM-DD&exam=YYYY-MM-DD` in the URL fixes the dates (used for the demo and tests).

## What is built
`plan.js` (scheduler, pure functions), `index.html` (UI), `tests/test_plan.js`. Built for the Agora Edtech Sprint, 23 Dec 2026, by one person.

## What is not built
Teacher or school view, accounts, sync between devices, reminders by mail. See `docs/BUSINESS_MODEL.md` for how these would be paid for.

## Honest limits
The review gaps (1, 3, 7 days) follow the common spaced-repetition rule of thumb, they are not tuned on data. There are no users yet, so no usage numbers are claimed anywhere.

Third-party code: none. Licence: MIT.
