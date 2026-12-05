---
title: CNNs on CIFAR-10
result: A 420,670-parameter CNN reaching 90.08% test accuracy on CIFAR-10, after manual backpropagation, custom optimisers, regularisation and residual-depth studies.
summary: EN4554 assignment in PyTorch. Each design choice was tuned on a fixed 45,000 / 5,000 split before a single final test evaluation.
category: perception
period: 2026
role: Solo coursework, EN4554 Deep Learning for Vision
stack: [PyTorch, NumPy, Jupyter]
metrics:
  - value: 90.08%
    label: CIFAR-10 test accuracy, evaluated once
  - value: 420,670
    label: parameters in the final model
repo: https://github.com/rivindu02/EN4554-Assignment-2-on-CNNs
cover: ../../assets/p/en4554-cifar.png
coverAlt: A row of CIFAR-10 sample training images with their class labels.
coursework: true
order: 43
---

- **Gradients:** manual backpropagation checked against autograd and centred finite differences, and gradient norms across ten layers.
- **Optimisers:** momentum SGD and bias-corrected Adam written by hand and compared at three learning rates.
- **Regularisation:** seven configurations on 5,000 images, three seeds each.
- **Depth:** plain and residual networks at depths 8, 20 and 56 with matched parameter counts.
- **Final model:** validation tuning and six ablations, then one test run: 90.70% validation, 90.08% test.
