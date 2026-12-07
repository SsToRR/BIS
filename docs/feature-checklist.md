# Feature checklist

| Area | Current status | Evidence |
| --- | --- | --- |
| Post photos | Implemented | Validated PNG/JPEG/WebP data, alt text, upload limits, authenticated image endpoint in `server.js`, and preview/rendering in `app.js` |
| Notifications | Implemented | Persistent like/comment/follow/RSVP notifications, unread count, read actions, and notifications page |
| Theme | Implemented | Saved light/dark theme preference in `app.js` and dark theme tokens in `styles.css` |
| Admin profile and five panel areas | Implemented | Admin identity link, overview, account capacity, member directory, report moderation, and event/session moderation |
| Administrator access | Implemented | The five earliest accounts by ID are admins; registration, admin-created accounts, deletion, and startup preserve the first-five policy |
| Admin member management | Implemented | Admin API and panel create, list/search, and delete members; the first-five role policy is enforced by the server |
| Search across three data types | Implemented | Authenticated search API returns students, posts, and upcoming events/study sessions |
| Week 14 API checks | Verified | Four passing checks in `tests/week14.test.js`; see `docs/week-14-test-report.md` |
| Campus events, unique attendance, and FIFO waitlists | Implemented | `events` and `event_rsvps` in both schemas; event APIs and event page in `server.js` and `app.js` |
| Co-working sessions | Implemented | Study together page with topic, place, start time, capacity, attendees, and queue |
| Account capacity settings | Implemented | Persistent `app_settings` value changed through admin-only settings endpoints |
| Accessibility settings and mobile navigation | Implemented | Larger text, contrast, reduced motion, skip link, keyboard focus, responsive navigation |
| Translate posts into the selected UI language | Implemented | Authenticated translation route proxies to MyMemory and discloses the provider before sending text |
| Focus and break timer | Implemented | Browser-saved 25-minute and 5-minute timer controls on the Study together page |
| Existing posts, saves, session duration, and localization | Retained | Existing features remain; `SESSION_DAYS` and `MAX_USERS` seed initial policy values |
| Existing registration, posts, comments, likes, search, follows, and post ownership | Existing features retained | Existing API, schemas, and interface flows |
| ERD and architecture diagram | Updated | `docs/erd.mmd` and `docs/architecture.mmd` |
| Classroom demo and six speaking parts | Prepared | `docs/demo-guide.md`, `docs/team-speaking-script.md`, and team handoff DOCX |
| Before/current comparison | Prepared | `docs/website-before-after.md` |
| Existing automated checks | Existing results retained | `docs/acceptance-test-results.md` predates the new event, admin, translation, and timer work. |
| Language and responsive visual review | Partially verified | The desktop sign-in screen loaded and displayed the 30-day policy. Kazakh/Russian copy and phone-width layout still need a manual walkthrough. |
