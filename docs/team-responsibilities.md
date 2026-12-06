# Team responsibilities and implementation evidence

| Student | Assignment | Implemented evidence |
| --- | --- | --- |
| Salamat Nurila | Campus events, limited attendance, waiting list, and unique registration | Event creation, seat limits, unique RSVPs, FIFO waiting-list positions, and automatic promotion after a cancellation in `server.js`, `app.js`, and both database schemas. |
| Ibrayev Miras | Co-working study sessions | A dedicated Study together page where students schedule sessions, join a small group, see attendees, and use the waiting list. |
| Aidaruly Ali | Administrator-managed campus capacity and member roles | Protected capacity setting, member creation/search, role updates, and account removal in the Admin panel. |
| Khurshitova Nazgul | Accessibility settings and phone usability | Saved larger-text, high-contrast, and reduced-motion preferences; skip link, visible keyboard focus, and compact phone navigation for the new pages. |
| Saken Aikhanym | Post translation and interface languages | English, Kazakh, and Russian source and target selectors; the target defaults to the UI language and the provider disclosure appears before a request. Existing interface localization remains. |
| Almat | Focus timer for study sessions | A 25-minute focus sprint and 5-minute break timer with start, pause, reset, and locally saved progress on the Study together page. |

Each speaker's first-person presentation part is in `docs/team-speaking-script.md` and in the team handoff DOCX. Compare the earlier and current site using `docs/website-before-after.md`.

## Week 14 ownership

| Student | Week 14 task | Implementation locations |
| --- | --- | --- |
| Salamat Nurila | Add photos to posts | `server.js`, both database schemas, `app.js`, and photo styles in `styles.css` |
| Ibrayev Miras | Post deletion and study-session host responsibility | Owner-only post delete flow and host/admin session cancellation in `server.js` and `app.js` |
| Aidaruly Ali | Four tests with report | `tests/week14.test.js` and `docs/week-14-test-report.md` |
| Khurshitova Nazgul | Theme | Theme preference and toggle in `app.js`; light/dark surfaces in `styles.css` |
| Saken Aikhanym | Notifications | Notification schema and API in `server.js`; badge and page in `app.js` |
| Almat | Admin profile and panel with five functions | Admin routes in `server.js`; profile badge and five panel areas in `app.js` |

Detailed paste locations are in `docs/week-14-member-instructions.md`.
