---
title: Reinforcement learning agents
summary: DQN and policy-gradient agents for four Gym environments, including Pong from raw pixels, with experiments on what keeps training stable.
group: course
course: AI3000 Reinforcement Learning
people: Prof. Easwer Subramanian
period: Jul–Nov 2025
tools: [Python, OpenAI Gym]
order: 4
todo:
  - Check the spelling of the instructor's name (Easwer or Easwar?).
  - Add `repo:` if the code is on GitHub.
---

Coursework that builds two kinds of agent and tests what affects their training.

- **DQN** agents for MountainCar-v0 and Pong-v0, with experience replay and image preprocessing for the pixel states.
- **Policy-gradient** agents for CartPole-v0 and LunarLander-v2, with reward-to-go and advantage normalisation.
- **Experiments** on exploration strategies, hyperparameters and batch sizes, and how each changes stability and convergence.
