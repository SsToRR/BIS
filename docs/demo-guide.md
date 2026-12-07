# Five-minute classroom demo

Start the local app with `node server.js`, open `http://127.0.0.1:3000`, and use a fictional demo account from the README. Use a second account for the waitlist walkthrough. Keep a second browser window at a narrow phone width for the mobile section.

1. **0:00–0:35 — Open the campus.** Show the feed and switch the interface to Қазақша, then Русский.
2. **0:35–1:10 — Campus events.** Create an event with one seat. Join it from a second account, then join from the first account to show the waitlist. Cancel the first RSVP and show the second student move into the seat.
3. **1:10–1:45 — Study together.** Create a co-working session and point out its topic, location, capacity, and attendee list. Start the 25-minute focus timer, switch to the five-minute break, and show its pause and reset controls.
4. **1:45–2:20 — Accessibility and phone.** Increase text size, enable contrast, and turn on reduced motion. Resize to a phone and use the navigation bar to open Events and Study together.
5. **2:20–2:55 — Translate a post.** Open Translate, choose the post's source and target languages, read the disclosure, then translate. The target starts with the current interface language.
6. **2:55–3:35 — Search.** Search for a student, a phrase from a post, and an event or study-session title to show the three result groups.
7. **3:35–4:30 — Admin member management.** Sign in with one of the first five accounts and show the Admin panel. Create or find a sixth account, confirm it has the student role and cannot open admin routes, then search for it in the member list.
8. **4:30–5:00 — Capacity and implementation.** Change the registration limit to a value at or above the current account count. Point out the protected routes and role column in `server.js` and the schemas.

On a fresh database, the seed script's five fictional accounts are the first five accounts and have administrator access. The six speaking parts are in `docs/team-speaking-script.md`.
