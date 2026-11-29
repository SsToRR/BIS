# Week 14 test report

**Run date:** 27 November 2026
**Command:** `node --test tests/week14.test.js` (Node.js runtime with `node:sqlite` support)

## Results

| Check | Result |
| --- | --- |
| Post photo storage/delivery and owner-only deletion | PASS |
| Study session cancellation stays with its host | PASS |
| Comment notification persists and read-all clears unread count | PASS |
| Admin overview, member search, report workflow, and capacity endpoints | PASS |

**Total:** 4 passed, 0 failed.

The tests invoke the API handler directly against a temporary SQLite database. They cover backend behavior; browser rendering and manual theme switching were not included in this run. JavaScript syntax checks for `app.js`, `server.js`, and `tests/week14.test.js` also completed successfully.
