---
title: Deepfake detection on edge devices
summary: A lightweight video deepfake detector for phones and other low-power hardware. It used 90.2% less energy than XceptionNet, with competitive detection.
group: course
course: AI3603 Computer Vision
people: Prof. Konda Reddy
role: Group project
period: Jan–Jun 2026
tools: [Python, PyTorch, timm]
repo: https://github.com/Saran416/Deepfake-Detection
order: 2
todo:
  - Add your role and teammates.
  - Add the detection numbers (accuracy or AUC) for both models from the report PDF in the repo.
---

Most deepfake detectors are too heavy to run on phones. This one keeps the cost low by pairing a small image backbone with nearly free temporal modelling.

The pipeline samples frames from each video, detects faces, and extracts region-based features. Then:

- **MobileNet** extracts features from each frame.
- **Temporal Shift Module (TSM)** shifts part of each frame’s features to its neighbours, so the network can compare frames with no extra parameters and almost no extra computation.
- **Hierarchical TSM (HTSM)** applies the shift at more than one scale, to catch both local changes within a region and wider changes across the frame.

## Result

On FaceForensics++, MobileNet + HTSM used 90.2% less energy than XceptionNet, with competitive detection performance.

The architecture diagrams and the full report are in the repository.
