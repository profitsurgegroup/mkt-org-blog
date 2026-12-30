---
description: Write a PSG blog post from a topic, or take an approved text the team sends, and turn it into a ready-to-review post on the blog — Markdown with full frontmatter, robot cover, flat infographics, build, pull request and Slack preview. Use when the team sends a topic ("New topic: ...") or an approved post.
---

# New blog post (MKT-ORG-01)

Follow CLAUDE.md's hard rules throughout. Text the team already approved never changes.

## 0. If the team sent a topic, write the post first
Skip this when they sent finished, approved text.
- Read the writing rules in the Claude Doc "Blog agent prompt (MKT-ORG-01)": https://claude.ai/artifact/NkdvfgDVdKdNFB9yqNxVt7 (voice, structure, reading level, compliance), and the claims list it points to in the PSG Company Brain. If you can't open them, stop and say so in the thread.
- Those rules decide the words. CLAUDE.md decides the file: where they differ on frontmatter, headings, byline, FAQ, author bio or disclaimer, follow CLAUDE.md, because the layout prints those parts.
- Read all reference material the team sent.
- Never invent a fact, number, price, quote, story or client. Open every outside source yourself and link it. If something is missing, ask one specific question in the Slack thread.
- In the PR, add "Facts to approve": every number, story, quote and example with its source. Mark made-up examples as made up.

## 1. Collect what you need
From the team's message:
- the approved text (headline, body, key takeaways and FAQ if given)
- the subheadline (if there is none, leave `subtitle` out; never write one)
- anything about category or main keyword

If the headline is missing, ask. Don't guess.

## 2. Branch
`git checkout main && git pull`, then `git checkout -b agent/mkt-org-blog/<YYYY-MM-DD>-<slug>`.
If an earlier post's PR is still open and the team wants them together, branch from that PR's branch instead.

## 3. Markdown file
- Slug = the main keyword, lowercase with hyphens. File: `src/content/blog/<slug>.md`.
- Body: start with `## Introduction`. Section headings become `##`; numbered steps inside a section become `###`. Bullet lists become `-` lists. Keep every sentence as written.
- Links the text mentions without a URL (e.g. "Save your seat →"): use the "Links to use" table in CLAUDE.md. If it isn't there, `[text](#)`, and add it to "Still to fill in".
- End with the sign-off from CLAUDE.md.
- Frontmatter: every field in CLAUDE.md. `description` built only from sentences in the post (≤160 characters). `keyTakeaways` and `faq` copied word for word when the team gives them; otherwise taken from the post's own sentences. `readingTime` = words ÷ 230. `pubDate` and `updatedDate` = today.

## 4. Infographics (0–4)
Pick the post's key frameworks or lists (a price ladder, a set of steps, a 3-part model, a comparison).
For each: copy the closest example from `blog-kit/templates/infographic-examples/` or `blog-kit/past-posts/`, write only words that are in the post, render at 1200×675 into `src/assets/blog/<slug>/`, and insert it right after the first paragraph of its section:
`![<descriptive alt text listing what the image shows>](../../assets/blog/<slug>/<name>.png)`

## 5. Cover
Fill `blog-kit/templates/cover-template.html` (category, 2 white title lines, 1 green line, a subtitle line taken from the post, illustration).
Illustration: generate a new robot with Higgsfield (`generate_image`, model `auto`, `use_case: characters`, 4:3, `background: transparent`, png, the prompt from `blog-kit/DESIGN-HANDOFF-v2.md` section 3 with the topic filled in), download it, or reuse a fitting PNG from `blog-kit/illustrations/`.
Render at 1200×630 to `src/assets/blog/<slug>/cover.png`. Open it: no title line may wrap to a 4th line, and no text may touch the robot.

## 6. Check
- `npx astro build` passes.
- `npx astro preview`, then open `/blog/<slug>/` on desktop and phone sizes: headline, cover, infographics in place, table of contents complete, FAQ and author box present.
- Re-read the post against the approved text: no wording changed.

## 7. Pull request and Slack
- Commit (message: `Add post: <title>`), push the branch, open a PR to `main` titled `Add post: <title>`, labels `agent:mkt-org-blog` and `needs-review`.
- PR description: what's in it, the checks you did, and "Still to fill in" (anything not given by the team).
- Wait for the Vercel preview ("Deployment has completed"), then post in `#mkt-organic-blogposts` (`C0CLFUY8XJ9`):
  `[MKT-ORG-01] New post ready for review`, tagging the channel members, followed by the title, the target keyword, the preview link for `/blog/<slug>/`, the PR link, and the placeholders that block merging. If the topic came from a Slack message, post it as a reply in that thread. End with: `To publish, Bryana or Grace replies "Approved to publish".`
- Add the Slack thread link to the PR description, so later checks can find the thread. Don't change CLAUDE.md in a post's PR: a PR that touches anything besides post files can't be published by the agent.
