---
name: add-update
description: Add a dated update or achievement (internship, award, paper, competition, finished project) to the site. Use when the user mentions news they want on their website.
---

# Add an update

- **Dated news and achievements:** `src/data/updates.yaml`. Add an entry:

  ```yaml
  - date: 2027-01-15                                 # a day, a month (2027-01) or just a year (2027)
    text: Started an internship at ...               # one sentence, past tense, plain
    link: /projects/some-project/                    # optional
    kind: award                                      # only for awards, ranks, competitions
  ```

  Use only as much of the date as the user gave: a year-only date shows as "2027". The home page's Announcements shows the latest five of everything; `/about/` lists every entry in one "Updates and achievements" list. `kind: award` entries also appear under Achievements on the CV page.
- **New project:** add `src/content/projects/<slug>.md` (copy an existing one for the fields; set `group:` to `personal`, `course` or `research`), and an update pointing to it.
- Only record what the user said. Don't round up results or invent names, dates or employers.

Run `npm run build`, commit, and push when the user wants it live.
