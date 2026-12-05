---
title: Zero-shot ConeSep for composed image retrieval
result: Reproduced ConeSep's FashionIQ results at 20, 50 and 80% label noise, then trained it only on LAION pseudo-triplets and tested zero-shot on FashionIQ, where targeted unlearning lifted the average from 40.68% to 41.51% in a pilot.
summary: ConeSep (CVPR 2026) trains composed image retrieval robustly on noisy triplets. I tested whether its noise handling still helps when nothing is trained on the target benchmark, keeping the BLIP-2 Q-Former architecture and changing only the training and evaluation protocol.
category: perception
period: 2026
role: Solo project
stack: [PyTorch, BLIP-2, Q-Former, Optimal transport, CUDA, Colab TPU]
metrics:
  - value: '0.84'
    label: points, largest gap between paper and our average recall across the three noise levels
  - value: +1.03 pp
    label: average recall from targeted unlearning, FashionIQ
  - value: 40.68 to 41.51
    label: zero-shot FashionIQ average, without and with unlearning (pilot)
repo: https://github.com/rivindu02/Zero-Shot-ConeSep
links:
  - label: Presentation (PDF)
    href: /media/conesep-slides.pdf
  - label: Presentation with videos (Canva)
    href: https://canva.link/ltmhif2z2qepvh8
  - label: ConeSep paper code
    href: https://github.com/iLearn-Lab/CVPR26-ConeSep
cover: ../../assets/p/conesep-method.jpg
coverAlt: Slide of the ConeSep training loop. Each batch passes through Geometric Fidelity Quantization to find noise, Negative Boundary Learning to build a negative anchor, and Boundary-based Targeted Unlearning to unlearn safely.
order: 21
---

## The problem

Composed image retrieval finds a target image from a reference image and a text edit, such as "make it black with long sleeves". Training needs (reference, edit, target) triplets, and hand-made triplets contain errors. The worst are hard noise: the reference and target look alike but the text is wrong, so the loss stays small and the sample passes as clean.

ConeSep handles this as geometry. It judges each triplet by where it sits in the embedding space, learns an anchor opposite the target to push noisy samples towards, and unlearns them with optimal transport while masking the clean neighbours.

![ConeSep at a glance: clean matches stay inside a cone around the target, while noisy samples are moved by targeted unlearning towards a learned negative anchor](../../assets/p/conesep-glance.jpg)

## Reproducing the paper

I first checked ConeSep's published FashionIQ numbers at 20, 50 and 80% injected noise. Our average recall landed within 0.84 points of the paper at every noise level.

| Noise | Paper average | Our average |
| ---: | ---: | ---: |
| 20% | 64.97 | 64.82 |
| 50% | 63.77 | 63.96 |
| 80% | 59.77 | 60.61 |

![Tables of paper and observed recall per FashionIQ category at 20, 50 and 80% noise](../../assets/p/conesep-reproduce.jpg)

## Does targeted unlearning help?

Two full runs on FashionIQ, 33,750 steps each, with and without unlearning. Unlearning improved 5 of the 6 category metrics and raised average recall by 1.03 points, from 55.27% to 56.30%; the paper reports +1.40 at 20% noise.

![Recall by category with and without targeted unlearning: gains on dress, shirt R@10 and toptee, and a 0.05 point drop on shirt R@50](../../assets/p/conesep-unlearning.jpg)

## Zero-shot transfer

The original ConeSep trains and tests on the same benchmark. My extension trains only on LAION-CIR-Combined pseudo-triplets, picks checkpoints on source validation alone, and evaluates the frozen model on FashionIQ. A plain contrastive BLIP-2 baseline uses the same initialisation and data split.

![Zero-shot pilot results on FashionIQ validation: without unlearning mean R@10 30.56, R@50 50.79, average 40.68; with unlearning 31.32, 51.21 and 41.51](../../assets/p/conesep-zeroshot.jpg)

This is a pilot: 128 source triplets, 4 epochs, one seed, FashionIQ validation only, and CIRR not yet evaluated. The repository also holds the paper-to-code audit, data integrity and contamination checks, resumable checkpoints and notebooks for a Colab TPU path, which is not yet validated.

Related: an earlier reproduction of [zero-shot composed image retrieval with TransAgg](/projects/zs-cir).
