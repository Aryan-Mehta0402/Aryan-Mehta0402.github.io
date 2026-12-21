---
title: Eclipse election simulator
summary: Simulates hundreds of moving voters and seven ways of influencing an election, from the command line or in the browser with no install.
group: course
course: AI3403 Multi-Agent Systems
role: Team project
period: Jul–Nov 2026
tools: [Python, Pyodide, JavaScript]
repo: https://github.com/splittersplatter/Multi_Agent_System
order: 1
todo:
  - Confirm this was the AI3403 course project, and add the instructor as `people:`.
  - Add your role and teammates.
  - If the browser version is published on GitHub Pages, add its address as `demo:`.
---

Eclipse is research software for elections as a multi-agent system. One engine drives a command-line tool, a browser view, replays and seven election-influence mechanisms. It is not a validated model of real elections.

- **Voters move.** The demo town has 200 voters who move with a random walk, meet each other, and estimate the likely majority from recent encounters. Published polls carry weight that decays between releases.
- **Runs anywhere.** The same pages run as a static website: the visitor’s browser runs the Python package through Pyodide, so each visitor gets a private simulation and no server is needed.
- **Reproducible.** Runs save checkpoints that can be resumed, replayed and exported to CSV and SVG. Replays check where the run came from and recompute its history.
- **No toy towns.** Every normal simulation needs at least 100 voters; smaller set-ups exist only as test fixtures.
