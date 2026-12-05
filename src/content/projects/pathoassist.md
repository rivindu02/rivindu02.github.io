---
title: PathoAssist microscope video analysis
result: Live microscope video with switchable processing overlays for cell counting and fluorescence measurement, tuned from a web UI. Fourth place at Brainstorm 2025.
summary: A FastAPI and OpenCV backend streams processed frames over WebSockets to a React front end with parameter controls and live charts.
category: perception
period: 2025
role: Team project, Brainstorm 2025
team: Mora-NeuroTech
stack: [Python, FastAPI, OpenCV, React, TypeScript, Recharts]
repo: https://github.com/Mora-NeuroTech/pathoassist
order: 39
---

- **Capture:** live video from a microscope camera or a webcam, with test patterns when neither is attached.
- **Pipelines:** modular overlays, such as cell detection and counting with threshold and size limits, and fluorescence detection.
- **Interface:** choose a pipeline, adjust its parameters and see the processed feed with live data plots.
