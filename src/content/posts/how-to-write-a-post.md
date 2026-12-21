---
title: How to write a post
date: 2026-12-21
summary: A sample post showing what Markdown can do on this site. It only appears in `npm run dev`.
tags: [meta]
sample: true
---

Each post is one Markdown file in `src/content/posts/`. The file name becomes the address: `my-first-post.md` is published at `/writing/my-first-post/`. Delete this file once you have a real post.

## The top of the file

```yaml
---
title: What I learned rebuilding India VIX
date: 2027-01-05
summary: One sentence for the list page and link previews.
tags: [volatility, india]
draft: true   # remove this line to publish
---
```

## What you can use

- Maths, inline like $\sigma^2 = \tfrac{2}{T}\sum_i \tfrac{\Delta K_i}{K_i^2} e^{rT} Q(K_i)$, or on its own line:

$$\mathbb{E}[\text{flips until HH}] = 6$$

- Code blocks with syntax highlighting.
- Images: put them in `public/images/` and write `![What it shows](/images/file.png)`.
- Bridge suits: type `!S`, `!H`, `!D`, `!C` to get !S !H !D !C.

To publish, commit and push. GitHub rebuilds the site in about a minute.
