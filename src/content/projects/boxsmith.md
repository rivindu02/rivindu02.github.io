---
title: Boxsmith
result: An interactive object-detection lab around a 173,536-parameter CNN trained from scratch, built to make NMS, IoU, precision-recall and mAP visible.
summary: Train a tiny detector on generated shapes, then move each threshold and watch detections, PR curves, AP and mAP respond.
category: perception
period: 2026
role: Solo project
stack: [PyTorch, Streamlit, Python]
repo: https://github.com/rivindu02/boxsmith
cover: ../../assets/p/boxsmith-preview.png
coverAlt: Boxsmith playground with threshold controls, predicted boxes, per-class PR curves and metrics.
order: 11
---

- Seeded generator for circles, squares and triangles with automatic box annotations and reproducible splits.
- A CNN with three anchor sizes for objectness, class and box regression.
- Separate controls for confidence, NMS IoU and evaluation IoU, to show the difference between ranking, suppression and matching.
- CPU tests in CI and a released model, so the lab runs without a GPU or a dataset download.
