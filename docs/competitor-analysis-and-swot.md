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
| All core functions work and 54 automated tests pass. Three interface languages. Runs locally with only Node.js and one SQLite file. Deployed on Vercel with a Postgres database. | Every account has the admin role now, so roles are not separated. Search covers only students. Photos are stored as text inside the database. Most code was first produced with AI tools and pushed from one account until week 13, so not every member knows every part equally well. No password reset and no email check. |

| Opportunities | Threats |
|---|---|
| A real campus need for events and study groups. Registration could be limited to the university email domain. Search can be extended to posts and events. Notifications can bring students back to the site. | Students already use Telegram and Instagram and may not move. Harmful content needs moderators. We are responsible for personal data. Free hosting plans have limits. Post translation depends on the outside service MyMemory. |

## Decision that follows

We do not try to replace messengers. We keep the scope small: one campus, a feed, search, events and study sessions.
Before the final exam we fix the two weaknesses that affect the demo most: separate the admin role from students, and extend search to posts and events.
