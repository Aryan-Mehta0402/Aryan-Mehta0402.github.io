---
title: Two heads in a row
added: 2026-12-21
difficulty: easy
tags: [probability, expectation]
answer: 6
source: Classic
---

You flip a fair coin until you get two heads in a row. On average, how many flips does that take?

## Hint

Keep track of only one thing: whether your last flip was a head. Write an equation for the expected number of flips left from each of those two situations.

## Solution

Let $E$ be the expected number of flips from the start (or just after a tail), and $E_H$ the expected number just after a single head.

From the start, one flip either gives a head (now in state $H$) or a tail (back to the start):

$$E = 1 + \tfrac12 E_H + \tfrac12 E.$$

After a head, one flip either finishes the game or sends you back to the start:

$$E_H = 1 + \tfrac12 \cdot 0 + \tfrac12 E.$$

The first equation gives $E = 2 + E_H$. Substituting the second, $E = 3 + \tfrac12 E$, so $E = 6$.

**Follow-up.** Heads then tails takes only 4 flips on average. Once you have a head, a tail finishes the game and another head keeps you where you are; with two heads, a tail throws away all your progress.
