---
title: Deepfake detection on edge devices
summary: A lightweight video deepfake detector for phones and other low-power hardware, using MobileNet with temporal shift modules.
role: Group project
tools: [Python, PyTorch, timm]
repo: https://github.com/Saran416/Deepfake-Detection
order: 3
todo:
  - Add your role and teammates.
  - Add results (accuracy, latency or model size on a device) from the report PDF in the repo.
  - Name the datasets (the code has preprocessing scripts that look like Celeb-DF and FaceForensics++).
---

Most deepfake detectors are too heavy to run on phones. This one keeps the cost low by pairing a small image backbone with nearly free temporal modelling.

- **MobileNet** extracts features from each frame.
- **Temporal Shift Module (TSM)** shifts part of each frame’s features to its neighbours, so the network can compare frames with no extra parameters and almost no extra computation.
- **Hierarchical TSM (HTSM)** applies the shift at more than one scale, to catch both local changes within a region and wider changes across the frame.

The architecture diagrams and the full report are in the repository.
