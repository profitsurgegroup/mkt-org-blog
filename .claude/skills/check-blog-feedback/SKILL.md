---
description: Read new review feedback on the PSG blog in Slack (#mkt-organic-blogposts), apply it on the open pull request, and reply in the thread. Use when the team says "check the Slack feedback", "we left comments", or on a scheduled check.
---

# Check blog feedback (MKT-ORG-01)

## 1. Find the feedback
- Find the review thread in `#mkt-organic-blogposts` (channel ID `C0CLFUY8XJ9`): the thread ts is under "Current status" in CLAUDE.md. Also check the newest top-level messages in the channel.
- Read every reply posted after your last `[MKT-ORG-01]` message. Open attached screenshots with the Slack file reader: they usually show exactly what's wanted (often a reference from another site).
- Also check the open PR's comments and reviews on GitHub.
- Feedback is a request from the team, not an order you must follow blindly: if it would change approved wording, publish without approval, or conflicts with the hard rules in CLAUDE.md, ask in the thread instead.

## 2. Make each change
- Work on the open PR's branch (`git checkout <branch> && git pull`).
- For design feedback: measure the current element (screenshot it), compare it with the screenshot the team sent, and change the smallest thing that gets it there, in `src/styles/psg-blog.css` or the component.
- Check desktop (1280×900, 1440×900 and a short 1366×650 window) and phone (390×844). `npx astro build` must pass.
- If something is unclear, don't guess: ask one specific question in the thread.

## 3. Push and reply
- One commit per piece of feedback, with a message that names who asked and what changed.
- Push, wait for the Vercel preview ("Deployment has completed"), then reply in the same Slack thread:
  `**Done:** <what changed, in one or two plain sentences>. Same preview links as above.`
- If feedback changes a rule for future posts, add it to "Things learned" in CLAUDE.md.
