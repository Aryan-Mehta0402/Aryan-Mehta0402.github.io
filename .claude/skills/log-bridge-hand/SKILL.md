---
name: log-bridge-hand
description: Write up a contract bridge hand for the site's /bridge diary, with the deal diagram, auction, contract, lead and result. Use when the user describes a bridge hand, pastes a PBN/LIN/BBO record, or wants a bidding or lead problem posted.
---

# Log a bridge hand

One Markdown file per hand in `src/content/bridge/<slug>.md`. The deal is drawn from the frontmatter by `src/components/BridgeDeal.astro`; the body is the story.

```markdown
---
title: A squeeze I nearly missed
date: 2026-12-21
event: Club pairs, board 7          # optional
deal: "N:Q73.A65.KT94.Q62 65.9874.862.KJT3 AK4.K32.QJ5.A874 JT982.QJT.A73.95"
dealer: S                           # N | E | S | W
vul: None                           # None | NS | EW | All
auction: "1NT P 3NT AP"             # starts with the dealer; P, X, XX, AP (all pass), 1C..7NT
contract: 3NT                       # optional, e.g. 4H, 3NTX
declarer: S                         # optional
lead: SJ                            # optional: suit letter + rank, T for ten
result: "="                         # optional: =, +1, -2, or text
you: S                              # optional: the seat the user held
hide: []                            # seats to keep face down for a problem, e.g. [N, E, S]
tags: [declarer play]
---

What happened, in the user's words. Write suits as !S !H !D !C (they become ♠ ♥ ♦ ♣).

## Answer

For problems only: the answer, hidden until clicked.
```

- **Deal format (PBN):** a seat, a colon, then four hands clockwise from that seat. Each hand is `spades.hearts.diamonds.clubs` with ranks `AKQJT98765432` (`10` also works). Leave a void suit empty: `AK4..QJ5.A87432`. Write a single `-` for a whole hand that wasn't recorded.
- The build checks every hand has 13 cards and no card appears twice, and stops with a message naming the problem. Run `npm run build` after writing.
- **Problems** ("what would you lead?"): set `you`, hide the other hands, leave `lead` and `result` out of the frontmatter so they don't spoil it, and put the answer under `## Answer`.
- Only write what the user told you about the play. Don't invent bidding systems, results or opponents' cards; ask if something is missing.

Commit as `Bridge: <title>` and push if the user wants it live.
