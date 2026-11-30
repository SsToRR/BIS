# Week 10 group presentation script

Copied from the team chat. Speaker order: Nurila, Aikhanym, Nazgul, Ali, Miras. The square brackets are the
placeholders that each speaker filled in before the lesson.

## 1. Nurila: stage, changes, requirements

Good afternoon. Our project is the Campus Student Social Network, a web app where students create profiles, post to a
feed, comment, like, search for classmates and follow them.

We are at a working prototype stage. Since the last check, we moved from planning documents to a running application
with a real database. One thing changed: we planned React, Express and PostgreSQL, but we built a browser-based HTML,
CSS and JavaScript frontend, a Node.js API and a SQLite database, because we could not install packages in our
environment. The separation between client, API and database stayed the same.

My responsibility was system analysis and requirements. I defined the core user journeys: register, build a profile,
post, interact, and find and follow other students. These journeys decided which features and tables the team built.
My evidence is the requirements documentation and the feature checklist. Before the next lesson, I will deliver
[number] acceptance criteria and a traceability table by [date].

## 2. Aikhanym: database

My responsibility was the database and ERD. I designed six tables: users, posts, comments, likes, follows and
sessions. Posts, comments and likes connect to users and posts through foreign keys. Deleting a user or post cleans up
its related records automatically.

The schema enforces our rules itself. A student cannot like the same post twice, cannot follow the same person twice
and cannot follow themselves. Post and comment lengths are limited, and I added indexes for the feed and comment
lookups.

My evidence is `database/schema.sql` and the ERD in `docs/erd.mmd`. Before the next lesson I will [measurable task].

## 3. Nazgul: interface and live demo

My responsibility was the interface and user actions. I built the responsive frontend in `index.html`, `styles.css`
and `app.js`.

Let me demonstrate. I sign in with a demo account. These are fictional accounts used only for this classroom demo.
I open the profile, then search "Computer Science" in Find students. I follow Jordan and open Connections to see the
following list. Back in the feed, I write a post, like another post and add a comment.

My evidence is this live demo. Before the next lesson I will [measurable task].

## 4. Ali: API and security

My responsibility was the API architecture and security. Everything you just saw goes through our Node.js API in
`server.js`.

Passwords are stored as scrypt hashes, never as plain text. Logins create a seven-day session in an HttpOnly cookie,
and the database stores only a hash of the session token. All SQL is parameterized, inputs are validated on the
server, and only the owner of a post can delete it. We also use a restrictive content security policy.

My evidence is `server.js`, which I can walk through. Before the next lesson I will [measurable task].

## 5. Miras: integration, risks, next milestone

My responsibility was integration and demonstration. I set up the run steps and the seed script. I will now refresh
the page: the post, like, comment and follow are all still there, because they are stored in the SQLite file and
survive restarts.

I also keep an honest record of what is missing. We have no automated tests yet, so we cannot claim test coverage.
We also have no profile editing, no password reset and no public deployment. This build is for local demonstration
only.
