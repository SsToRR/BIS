# AI usage

We used AI tools a lot in this project. This file says where, and what we checked or changed afterwards.
It is a draft until every member has confirmed their own row.

## Tools and what they were used for

| AI tool | Used by | Used for | What we checked or changed |
|---|---|---|---|
| ChatGPT desktop app (coding agent) | Member 24B031810 | First version of the app (browser interface, Node.js API, SQLite schema, seed data), the weekly feature code of weeks 9 to 13, the test files, the Vercel and Neon deployment files, the weekly speaking scripts and the documents in `docs/` | The automated tests are in the repository and all 54 pass (30 November 2026). The live site was checked after deployment (`docs/vercel-readiness.md`). Errors found after AI output were fixed in later commits, see the list below. |
| AI-prepared patch files for week 14 (tool to be confirmed by the member who prepared them) | All members | One patch per member with that member's week 14 change | Each member applied the patch on their own branch and committed it from their own account. Two patches did not run as committed. One was repaired (see the list below) and one is not merged yet. |
| Claude Code | Member 24B030178 | Reading and explaining the API and security code, applying the week 14 test patch and opening PR #3, finding and fixing the test cleanup error on Windows, drawing the use-case, ER and architecture diagrams, first drafts of the end-term documents and reports | Every link in the reports was checked against the repository. Test numbers come from real runs. The account limit was checked on the live site (500 to 499, a value below the number of accounts is rejected with HTTP 400, then back to 500). Two demo components are marked "Partly" because the code does not meet the full requirement yet. |
| Other tools used by single members | to be confirmed | to be confirmed by each member in their individual report | to be confirmed |

## Errors in AI output that we found and fixed

| Problem | Fix |
|---|---|
| The dark theme functions were placed inside another function, so the theme button could not call them | `cf10ef3`, with a new unit test |
| The saved theme was not applied after login | `e15fff8` |
| The notification, admin and report routes were added after `module.exports`, outside the API handler, so the server file did not load | `1bc6bb8` |
| Nested API paths did not reach the Vercel function | `fcd7819` |
| The week 14 test file was reported as failed on Windows because the temp folder could not be deleted | `834f357` |

## What AI did not do

- It did not present the project or answer the teacher's questions. Each member explains their own part.
- No passwords, API keys or personal data were given to AI tools. The demo accounts are fictional.

## Known limits of our checking

- Kazakh and Russian texts are not covered by automated tests.
- The phone layout and the dark theme colours were checked by eye only.
- The branch `week14/saken-aikhanym` is not merged because its `server.js` does not load.
