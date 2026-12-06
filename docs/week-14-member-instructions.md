# Week 14 implementation handoff

The week 14 features are already integrated. Use these locations to review or make each member's real contribution; commit only work you personally reviewed and changed. The app keeps its existing single-file frontend and API, so apply the `app.js` and `server.js` edits as focused patches instead of replacing whole files.

## Salamat Nurila — add photos to posts

1. In `database/schema.sql` and `database/schema.postgres.sql`, add `image_data` and `image_alt` to `posts`.
2. In `server.js`, place `validatePostImage` beside the text validators, give post create/update bodies the larger image limit, persist image data in `POST /posts` and `PUT /posts/:id`, and serve bytes from `GET /posts/:id/image`.
3. In `app.js`, update `feedPage` and `postCard`; the upload input is named `image_file`, preview uses `data-post-photo`, and alt text is stored as `image_alt`.
4. In `styles.css`, use the week 14 photo rules for `.photo-picker`, `.photo-preview`, and `.post-image`.

## Ibrayev Miras — post deletion and study-session host responsibility

1. In `server.js`, keep the owner check in `DELETE /posts/:id`. Study session cancellation uses the existing `DELETE /events/:id` route, which now checks the host and also permits an administrator to cancel.
2. In `app.js`, review `postCard`'s owner-only delete control and the `delete-post` handler. Review `eventCard`'s host/admin cancel control and the `delete-event` handler; study sessions use the session-specific label.
3. The focused host-cancellation check is named `study session cancellation stays with its host` in `tests/week14.test.js`.

## Aidaruly Ali — four tests and report

1. Keep the four week 14 API checks in `tests/week14.test.js`: photo storage and owner-only post deletion, study-session host cancellation, notification/read state, and admin workflow.
2. After changing those checks, run the command in `docs/week-14-test-report.md` and update that report with the observed counts and any failures. Do not copy a previous pass result over a new run.

## Khurshitova Nazgul — theme

1. In `app.js`, theme preference loads from `campus-theme`, `applyTheme` sets the root theme, and `theme-toggle` persists the selection. The control is inside the Accessibility menu on signed-in and sign-in screens.
2. In `styles.css`, review the `:root[data-theme="dark"]` block near the end of the file. Keep the light/dark setting in CSS variables so the user selection applies across pages.

## Saken Aikhanym — notifications

1. In both database schemas, review `notifications` and its recipient/time index.
2. In `server.js`, review `createNotification`, the `/notifications` and read routes, and creation on likes, comments, follows, and event RSVPs.
3. In `app.js`, review the notification badge in `shell`, `notificationPage`, unread summary in `loadSidebar`, and the notification click/read actions.

## Almat — admin profile and five panel functions

1. In `app.js`, the signed-in admin profile shows an Admin badge and a link to the panel. `adminPage` contains five working areas: campus overview, account capacity, searchable member directory, post reports/moderation, and event/study-session moderation.
2. In both database schemas, review the `post_reports` table used by the report queue.
3. In `server.js`, review the protected `/admin/overview`, `/admin/settings`, `/admin/users`, `/admin/reports`, and `/admin/events` routes, plus report resolution and admin removal actions.
4. In `styles.css`, use the `.admin-*` rules for the stats, member rows, report queue, and event list.
