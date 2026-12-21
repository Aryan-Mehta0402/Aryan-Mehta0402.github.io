---
title: Spin again?
added: 2026-12-21
difficulty: medium
tags: [probability, conditional probability]
answer: 3/4
source: Classic interview question
---

A six-chamber revolver holds two bullets in **adjacent** chambers. The cylinder is spun once, the gun is pointed at your opponent, and the trigger is pulled: click, an empty chamber.

It’s your turn. You may pull the trigger again straight away, which fires the next chamber, or spin the cylinder first. If you choose the better option, what is your probability of surviving?

## Hint

Number the chambers 1 to 6 with the bullets in 1 and 2. Which empty chambers could your opponent have been on, and which chamber comes next after each?

## Solution

The opponent was on one of the four empty chambers, 3, 4, 5 or 6, each equally likely. The next chambers are 4, 5, 6 and 1. Only the last of these holds a bullet, so firing straight away kills you with probability $\tfrac14$.

Spinning resets the cylinder: two of six chambers are loaded, so you die with probability $\tfrac13$.

Don’t spin. You survive with probability $\tfrac34$.
