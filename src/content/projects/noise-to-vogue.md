---
title: Noise to Vogue
result: Two DDPMs trained on Fashion-MNIST with linear and cosine noise schedules, compared on 1,024 held-out images, with a viewer built on real model predictions.
summary: "A small unconditional diffusion model and an explorer for its mathematics: forward corruption, predicted noise, clean-image estimates and schedule comparisons."
category: perception
period: 2026
role: Solo project
stack: [PyTorch, U-Net, FastAPI, Python]
repo: https://github.com/rivindu02/noise-to-vogue
cover: ../../assets/p/vogue-samples.png
coverAlt: Grids of generated Fashion-MNIST garments from the linear and cosine schedule models.
order: 12
---

- 8,000 updates per schedule with EMA weights; all 200 reverse transitions executed when sampling.
- Noise microscope: the original image, the injected noise, the predicted noise and the reconstruction, with the coefficients that link them.
- Signal-matched comparisons with standard errors and downloadable experiment records.

![32 samples from each schedule](../../assets/p/vogue-samples.png)
