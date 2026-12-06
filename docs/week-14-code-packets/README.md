# Week 14 teammate code packets

Each `.patch` file contains the implementation changes assigned to one teammate. Apply it from the repository root in a clean checkout at the **pre–Week 14 commit** (the commit these local changes were based on). The patches will not apply to the already-updated worktree because the same changes are already present there.

## Packets

- `Salamat-Nurila.patch` — post photo upload, validation, storage, display, and image schema.
- `Ibrayev-Miras.patch` — post-delete flow in the single-post view and host/admin study-session cancellation controls.
- `Aidaruly-Ali.patch` — four Week 14 API tests and their test report.
- `Khurshitova-Nazgul.patch` — persistent theme toggle, dark theme, and shared Week 14 UI styling.
- `Saken-Aikhanym.patch` — notification translations, state, unread badge, notification triggers, RSVP notification, and single-post lookup.
- `Almat.patch` — admin profile/panel, protected admin APIs, reporting/moderation, and shared schema/routes used by the notification and admin features.

The notification and admin features share insertion points in `server.js`, `app.js`, and the schema files. The shared API/page/schema integration hunks are in Almat's packet; the notification-specific triggers and badge/state changes are in Saken's packet. Salamat's server helper hunk also includes `createNotification`, which is shared infrastructure next to the photo validator.

## Apply, review, and push

For each person, use a separate branch from the same pre–Week 14 base commit. Copy the assigned patch into that checkout, then run from the repository root:

```sh
git switch -c week14/<member-name>
git apply --unidiff-zero --check /path/to/<member-packet>.patch
git apply --unidiff-zero /path/to/<member-packet>.patch
git diff --check
git diff
```

Review and understand the changes before committing them under the teammate's own Git identity. Then stage the files shown by `git diff --name-only`, commit, and push the branch:

```sh
git add <changed-files>
git commit -m "<week 14 contribution>"
git push -u origin week14/<member-name>
```

Open a pull request for each branch and merge all six before running the complete Week 14 feature set. Each teammate should only commit the patch they reviewed and are prepared to explain. Do not use the current already-updated workspace as the patch target.
