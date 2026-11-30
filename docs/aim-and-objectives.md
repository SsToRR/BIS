# Aim and objectives

## Problem and users

Students of one university get campus news, study help and event invitations from many separate chat groups.
Messages scroll away fast, and a new student cannot easily find who studies the same major or which events still have places.
The users are students of the campus. Administrators keep the content safe and control how many accounts can register.

## Aim

Build a working web social network for the students of one campus where a student can register, post, find classmates
and join campus events in English, Kazakh or Russian, with an admin panel for moderation, shown live at the final exam.

## Objectives

Each objective has a check that anyone can repeat.

| # | Objective | How to check it |
|---|---|---|
| 1 | Accounts: registration, login and logout with scrypt password hashes and a 30-day session cookie | Acceptance tests AC-01 to AC-08 in `tests/acceptance.test.js` |
| 2 | Social functions: posts with photos, comments, likes, follows and saved posts, where only the author can edit or delete a post | Tests AC-11 to AC-24, `tests/post-edit.test.js`, `tests/week14.test.js` |
| 3 | Search: find students by name, major or faculty, at most 30 results sorted by name | Test AC-10 and the Find students page |
| 4 | Three interface languages: English, Kazakh and Russian, with the choice remembered in the browser | Switch the language on the sign-in page and in the top bar |
| 5 | Admin panel: campus overview, member search, report queue, removal of posts and events, and the account limit | Test "admin panel reports, member search, overview, and capacity endpoints work" in `tests/week14.test.js` |
| 6 | Keep every automated test passing and keep the app deployed | `npm test` (54 tests on 30 November 2026) and https://bis-ashy-phi.vercel.app/api/health |
