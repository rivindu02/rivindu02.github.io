---
title: Zero-shot composed image retrieval
result: Reproduced TransAgg, which finds an image from a reference photo plus a text edit such as "make it black", training only on automatically built LAION data and testing zero-shot on FashionIQ.
summary: EN3160 research-paper study by team Sentinels. I trained the models on the LLM-generated and combined 32k-triplet datasets; my teammate ran the FashionIQ evaluation and built a fashion search demo on top.
category: perception
period: 2025
role: Model training, team of two, EN3160 research paper
team: Team Sentinels
stack: [PyTorch, CLIP ViT-B/32, BLIP, Weights & Biases]
metrics:
  - value: 32k
    label: training triplets, Laion-CIR-Combined
  - value: 0.26 to 0.05
    label: training loss over ten epochs, longest run
repo: https://github.com/rivindu02/ZS-CIR-EN3160-project
links:
  - label: Presentation (PDF)
    href: /media/zs-cir-slides.pdf
  - label: Original paper
    href: https://arxiv.org/abs/2306.07272
cover: ../../assets/p/zs-cir-slide-architecture.jpg
coverAlt: Presentation slide of the TransAgg architecture, turning a pink handbag and the text "Make it Black" into a black handbag.
coursework: true
order: 20
---

## The problem

Composed image retrieval finds a target image from a reference image and a sentence that says what to change. Supervised models need hand-labelled triplets, which are slow to make and do not transfer to new domains. TransAgg instead trains on triplets built automatically from LAION-COCO captions, then is tested on benchmarks it never saw.

## What I did

- Trained TransAgg with CLIP ViT-B/32 and BLIP backbones on Laion-CIR-LLM (16k) and Laion-CIR-Combined (32k).
- Logged the runs in Weights & Biases. Training loss fell from 0.41 to 0.10 over five epochs in one run, and from 0.26 to 0.05 over ten in the other, with validation loss tracking it.

![Training and validation loss over ten epochs](../../assets/p/zs-cir-train-combined.png)

## Presentation

Slides from the course presentation. The full deck is in the [PDF](/media/zs-cir-slides.pdf).

![Comparison slide with recall charts and result tables](../../assets/p/zs-cir-slide-comparison.jpg)

![Slide showing the StyleNStay fashion search demo built on the trained model](../../assets/p/zs-cir-slide-demo.jpg)
