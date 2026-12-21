---
title: Soccer commentary generation
summary: A multimodal system that writes play-by-play commentary from broadcast soccer video, and a survey of the field.
group: research
people: Sandipan Dandapat (IIT Hyderabad) and Manish Gupta (Microsoft)
order: 1
todo:
  - Add when the research started (`period`), and a link to the survey paper once it is out.
  - Add a repository or demo link if you can share one.
---

Research with Sandipan Dandapat (IIT Hyderabad) and Manish Gupta (Microsoft) on generating live commentary for soccer matches.

## The system

It writes play-by-play commentary straight from broadcast video, in three parts:

- **Game state.** Broadcast2Pitch reconstructs the state of the game from the broadcast footage.
- **Events.** T-DEED spots events in the video, and temporal aggregation combines them over time.
- **Commentary.** GPT-5.4 writes the commentary with a rolling context, so it stays grounded in what happened and coherent from one line to the next.

## The survey

I co-authored a survey paper on the landscape of soccer commentary generation.
