---
title: Shortcut Sleuth
result: A controlled CNN versus ViT study. Trained with correlated backgrounds, the ViT flips its prediction on 96.4% of objects when only the background changes; the CNN on 0.3%.
summary: Did the model learn the shape or the background? A three-seed, 12-run experiment with foreground-preserving background swaps, verified evaluation and an interactive lab.
category: perception
period: 2026
role: Solo project
stack: [PyTorch, CNN, Vision Transformer, Python]
metrics:
  - value: 96.43%
    label: ViT background flip rate (correlated training)
  - value: 0.32%
    label: CNN background flip rate (correlated training)
  - value: "12"
    label: runs, 3 seeds per condition
repo: https://github.com/rivindu02/shortcut-sleuth
cover: ../../assets/p/sleuth-lab.png
coverAlt: The background lab. A circle on a conflicting background is classified as a circle by the CNN and as a square by the ViT.
featured: true
order: 5
---

## The question

Models trained on data where the background predicts the label can learn the background instead of the object. Which architecture is more prone to it, when everything else is held fixed?

## Design

- Deterministic 64 x 64 renders with exact background allocation and hash-checked split isolation.
- A small CNN and a patch-based ViT, both from random initialisation, one shared training recipe, matched data orders.
- Correlated training (95% canonical backgrounds) against an independent-background control.
- Paired evaluation: the same 3,000 held-out objects on all three backgrounds, with only background pixels changed.

## Results

Mean and sample standard deviation over seeds 0, 1 and 2:

| Model | Training backgrounds | Conflicting-background accuracy | Background flip rate |
| --- | --- | ---: | ---: |
| CNN | Correlated | 99.83% +/- 0.19 | 0.32% +/- 0.36 |
| CNN | Independent | 100.00% +/- 0.00 | 0.00% +/- 0.00 |
| ViT | Correlated | 24.32% +/- 5.23 | 96.43% +/- 3.44 |
| ViT | Independent | 97.70% +/- 2.90 | 2.23% +/- 2.17 |

![Accuracy and background sensitivity per model with seed standard deviations](../../assets/p/sleuth-overview.png)

The expected collapse happened for the ViT and not for the CNN. Independent backgrounds fixed the ViT. These findings hold for this synthetic task and training recipe, and the repository keeps failed and inconclusive development runs next to the final ones.
