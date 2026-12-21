---
title: A hundred prisoners and a hundred boxes
added: 2026-12-21
difficulty: hard
tags: [probability, combinatorics, strategy]
answer: 0.3118
source: Classic (Gál and Miltersen, 2003)
---

A room holds 100 boxes, numbered 1 to 100. Each box contains a slip with one prisoner’s number, from 1 to 100, in a random order. One at a time, each of 100 prisoners enters, opens at most 50 boxes, then leaves the room exactly as it was. They cannot talk once the game starts.

They are all freed if **every** prisoner finds their own number; otherwise none are. Opening boxes at random, the chance is $2^{-100}$. With a strategy agreed beforehand, they can do much better. What is the best chance of success, to four decimal places?

## Hint

Prisoner $k$ starts at box $k$. Whatever number they find, they open that box next. When does this chain lead them to their own number?

## Hint 2

The slips define a random permutation of 1 to 100. Following the chain from box $k$ walks around the cycle that contains $k$.

## Solution

Use the chain strategy: prisoner $k$ opens box $k$, then the box with the number they found, and so on. Because they start at the box with their own label, they are walking around the cycle of the permutation that contains $k$, and that cycle ends at the box holding slip $k$. So prisoner $k$ succeeds exactly when their cycle has length at most 50.

Everyone succeeds if and only if the permutation has no cycle longer than 50. A permutation of 100 can contain at most one cycle of length $\ell > 50$, and the probability that it contains a cycle of exactly length $\ell$ is $1/\ell$. So

$$P(\text{freed}) = 1 - \sum_{\ell=51}^{100} \frac{1}{\ell} \approx 0.3118.$$

As the number of prisoners grows, this tends to $1 - \ln 2 \approx 0.3069$. This strategy is also optimal: no other strategy does better.
