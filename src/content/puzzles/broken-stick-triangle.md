---
title: Breaking a stick into a triangle
added: 2026-12-21
difficulty: medium
tags: [probability, geometry]
answer: 1/4
source: Classic
---

Pick two points on a stick independently and uniformly at random, and break it at both. What is the probability that the three pieces can form a triangle?

## Hint

Three lengths that add up to 1 form a triangle exactly when each one is shorter than ½. Draw the two break points as a point in the unit square.

## Solution

Let the stick have length 1 and the break points be $X$ and $Y$, uniform on $[0,1]$. By symmetry, take $X < Y$ and double at the end.

The pieces are $X$, $Y - X$ and $1 - Y$. The triangle inequality for three lengths summing to 1 says each must be less than $\tfrac12$:

$$X < \tfrac12, \qquad Y - X < \tfrac12, \qquad Y > \tfrac12.$$

In the unit square, the half where $X < Y$ is a triangle of area $\tfrac12$. The region satisfying all three conditions is the small triangle with corners $(0,\tfrac12)$, $(\tfrac12,\tfrac12)$ and $(\tfrac12, 1)$, of area $\tfrac18$.

Adding the mirror image for $X > Y$, the probability is $2 \times \tfrac18 = \tfrac14$.
