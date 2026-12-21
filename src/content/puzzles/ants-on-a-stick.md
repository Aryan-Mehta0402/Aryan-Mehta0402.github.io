---
title: Ants on a stick
added: 2026-12-21
difficulty: easy
tags: [logic]
answer: 100
source: Classic
---

Twenty-five ants are placed on a stick 1 metre long. Each one walks at 1 cm per second, either left or right. When two ants meet, both turn around instantly. An ant that reaches an end falls off.

Whatever the starting positions and directions, what is the longest it can take, in seconds, until every ant has fallen off?

## Hint

The ants are identical. If you stop caring which ant is which, what does a collision look like?

## Solution

When two ants bump and both turn around, the picture is exactly the same as if they had walked straight through each other: there is still one ant going each way from that point. So, ignoring labels, every ant just walks in a straight line at constant speed.

An ant walking straight is off the stick within 100 seconds, since it covers at most 100 cm. The worst case is an ant starting at one end and facing the other, so the answer is **100 seconds**. The number of ants doesn’t matter.
