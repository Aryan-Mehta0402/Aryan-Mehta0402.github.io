---
name: new-post
description: Create or edit a blog post for the site's /writing page. Use when the user wants to write, draft or publish a post, or turn notes into one.
---

# Write a post

Posts are Markdown files in `src/content/posts/<slug>.md`, published at `/writing/<slug>/` and in `/rss.xml`.

```markdown
---
title: What I learned rebuilding India VIX
date: 2027-01-05
summary: One sentence for the list page and link previews.
tags: [volatility]
draft: true        # remove to publish
---
```

- It's the user's writing. Help structure and tighten it, but keep their voice and claims; don't add facts, numbers or opinions they didn't give you. Mark anything you're unsure of with a question for them.
- Use the house style from the design skill's writing guide (`.claude/skills/taste-copywriting/SKILL.md`): plain words, one idea per paragraph, no slogans.
- Maths with `$...$`, code blocks, images in `public/images/`, bridge suits with `!S !H !D !C`.
- New posts start as `draft: true`. They show in `npm run dev` but not on the live site until the user says to publish.
- Delete `src/content/posts/how-to-write-a-post.md` (the sample) once a real post exists.

Run `npm run build`, commit as `Post: <title>`, and push when the user wants it live.
