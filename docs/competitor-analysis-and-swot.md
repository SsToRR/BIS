# Competitor analysis and SWOT

## Competitor analysis

We compared Campus with the three tools students of our university already use for the same needs.

| Competitor | What they do well | Weak points | How we are different |
|---|---|---|---|
| Telegram groups and channels | Fast messages, everybody already has it, channels for announcements | Messages scroll away, every course has its own chat, no student profile with major and faculty, no seat limit for events | Posts stay in a feed, students are searched by name, major or faculty, events have seats and a waiting list |
| Instagram | Photos and stories, very large audience | Open to everyone and not tied to one university, the feed is ordered by an algorithm and has ads, no study tools | Only for one campus, a simple feed of your own posts and the people you follow, study sessions with a focus timer |
| Microsoft Teams (used by the university) | Official classes, assignments, calls and files | Made for courses and teachers, students cannot follow each other or keep a public profile, heavy for small talk | A student-to-student space: follows, likes, saved posts and events that any student can create |

## SWOT

| Strengths | Weaknesses |
|---|---|
| Campus feed, events, study sessions, and three interface languages. Runs locally with Node.js and SQLite; hosted deployment uses Postgres. | Search uses keyword matching without advanced filters. Photos are stored as text in the database. There is no password reset or email verification. Some earlier project code was pushed from one account, so team members need to prepare to explain the whole system. |

| Opportunities | Threats |
|---|---|
| A real campus need for events and study groups. Registration could be limited to the university email domain. Advanced search filters could improve discovery. Notifications can bring students back to the site. | Students already use Telegram and Instagram and may not move. Harmful content needs moderators. We are responsible for personal data. Free hosting plans have limits. Post translation depends on the outside service MyMemory. |

## Decision that follows

We do not try to replace messengers. We keep the scope small: one campus, a feed, search, events and study sessions. The current classroom build gives every account administrator access, so it does not provide student/admin separation; it searches across students, posts, and events. Future work should restore restricted admin roles and add domain-restricted registration and advanced filters.
