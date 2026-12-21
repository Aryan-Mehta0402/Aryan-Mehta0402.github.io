---
name: add-update
description: Add a dated update or achievement (internship, award, paper, competition, finished project) to the site, or refresh the "Right now" line. Use when the user mentions news they want on their website.
---

# Add an update

- **Dated news and achievements:** `src/data/updates.yaml`. Add an entry:

  ```yaml
  - date: 2027-01-15
    text: Started a quant research internship at ...   # one sentence, past tense, plain
    link: /projects/some-project/                    # optional
    kind: award                                      # only for awards, ranks, competitions
  ```

  The home page shows the latest four; `/about/` shows all, and `kind: award` entries also appear under Achievements.
- **"Right now":** edit `now` in `src/site.config.ts` (text and the `updated` month).
- **New project:** add `src/content/projects/<slug>.md` (copy an existing one for the fields), and an update pointing to it.
- Only record what the user said. Don't round up results or invent names, dates or employers.

Run `npm run build`, commit, and push when the user wants it live.
