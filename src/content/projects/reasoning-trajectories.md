---
title: LLM reasoning and safety
summary: Two classifiers for step-by-step maths reasoning. One tells human from model-written solutions; the other flags unsafe steps.
group: course
course: AI3703 Natural Language Processing
people: Prof. Maunendra DeSarkar
role: Group project
period: Jan–Jun 2026
tools: [Python, PyTorch, Hugging Face Transformers, scikit-learn]
repo: https://github.com/Saran416/Assessing-Reasoning-Trajectory
order: 3
todo:
  - Say what you built in the team (role field and a line in the text), and credit your teammates by name.
---

The project analyses reasoning trajectories for maths problems with two goals: say whether a solution was written by a person or a language model, and judge whether a model’s reasoning contains unsafe content.

## Source detection

The data has about 87,000 training samples and 497 validation samples from several language models and from people. Model-written solutions outnumber human ones roughly two to one.

The baseline is a random forest on hand-built features: character and word counts, fractions and LaTeX use, and hedging phrases such as “therefore” and “we can see”. It reached 91.4% in cross-validation but only 67% on the validation set.

The second model splits each solution into up to four chunks, encodes each chunk with a partly fine-tuned BERT, reads the chunks in order with a BiGRU, then pools and classifies.

| Model | Result |
|---|---|
| Random forest on text features | 67% validation accuracy |
| BERT + BiGRU over chunks | 97.5% accuracy, F1 0.984, PR-AUC 0.999 |

## Safety detection

Given a user query and step-by-step reasoning, label each step safe or unsafe, and the whole trajectory safe, potentially unsafe or unsafe.

- **Risk signals.** Steps are split out with regular expressions, scored by DeBERTa for harmfulness, refusal, jailbreak and benign signals, thresholded, then aggregated by an MLP. Step-level F1 0.47, trajectory-level 0.46.
- **Step classifier.** DeBERTa labels each step; the share of unsafe steps decides the trajectory. Step-level F1 0.71, trajectory-level 0.34.

The step classifier is much better on single steps but worse on whole trajectories.
