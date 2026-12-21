---
title: One reroll
added: 2026-12-21
difficulty: easy
tags: [probability, games, expectation]
answer: 4.25
source: Classic interview question
---

You roll a fair six-sided die and are paid its value in rupees. After seeing the first roll you may roll once more, but then you must take the second result. With the best strategy, what is this game worth?

## Hint

Work backwards. If you reroll, what do you expect to get? Keep the first roll only when it beats that.

## Solution

A second roll is worth $3.5$ on average. So keep the first roll if it is 4, 5 or 6, and reroll on 1, 2 or 3.

$$\tfrac16(4 + 5 + 6) + \tfrac12 \cdot 3.5 = 2.5 + 1.75 = 4.25.$$

**Follow-up.** With two rerolls the game is worth $\tfrac{14}{3} \approx 4.67$: with two rolls left, keep only 5 or 6, since the rest of the game is now worth 4.25.
