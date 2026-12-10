---
title: PCB defect detector
result: Finds defective circuit boards after seeing only good ones. Image AUROC 0.90 on four VisA board types, with no training and no GPU.
summary: Few-shot anomaly detection with frozen DINOv2 features. It stores patches from 16 good boards, flags anything that looks unlike them, and comes with an analysis of where it fails.
category: perception
period: 2026
role: Solo project
stack: [Python, PyTorch, DINOv2, timm, pytest, GitHub Actions]
metrics:
  - value: "0.90"
    label: image AUROC, mean of 4 board types and 3 random selections
  - value: 73% / 12%
    label: defective boards caught / good boards wrongly flagged
  - value: 0.94 s
    label: per board on a laptop CPU
repo: https://github.com/rivindu02/pcb-defect-detector
links:
  - label: Full analysis
    href: https://github.com/rivindu02/pcb-defect-detector/blob/main/GUIDE.md
cover: ../../assets/p/pcb-cover.jpg
coverAlt: A circuit board with a bent pin. The left half is the photo; the right half is the model's heatmap, brightest on the bent pin.
featured: true
order: 7
---

## The problem

Defects are rare and all different, so collecting examples of each kind is hard. Good boards are easy to find. This detector learns only what good looks like and flags anything that does not match.

<video data-loop muted loop playsinline preload="none" poster="/media/pcb-demo-poster.jpg" aria-label="Four new circuit boards, each followed by its defect heatmap">
  <source src="/media/pcb-demo.webm" type="video/webm" />
  <source src="/media/pcb-demo.mp4" type="video/mp4" />
</video>

*Four new boards, each followed by its heatmap.*

## How it works

1. **Describe.** A 448 x 448 photo goes through a frozen DINOv2 ViT-S/14, which turns it into 1,024 patches of 384 numbers each.
2. **Remember.** Patches from 16 good boards form the memory bank.
3. **Compare.** Each patch of a new board gets the cosine distance to its nearest stored patch. A normal solder joint sits close to a stored one; a scratch matches nothing.
4. **Decide.** The board's score is the mean of its worst 1% of patches. One worst patch would be too noisy, and an average over all of them would hide a small defect.

The limit is the 95th percentile of 20 other good boards. Boards already in the bank would match themselves and set it far too low, so the code refuses to mix the two.

The method follows [PatchCore](https://arxiv.org/abs/2106.08265) and [AnomalyDINO](https://arxiv.org/abs/2405.14529). This is my own small implementation, not the authors' code.

## Results

Official VisA split, 16 good boards in memory, mean of three random selections:

| Board | Image AUROC | Defective boards caught | Good boards wrongly flagged |
| --- | ---: | ---: | ---: |
| pcb1 | 0.903 | 72% | 12% |
| pcb2 | 0.833 | 67% | 17% |
| pcb3 | 0.917 | 70% | 8% |
| pcb4 | 0.944 | 81% | 11% |
| **Mean** | **0.900** | **73%** | **12%** |

Four good boards already give most of the benefit, with a mean AUROC of 0.88. One is a gamble: on pcb1 the result ran from 0.47 to 0.91 depending on which board was picked.

![Image AUROC for 1, 4 and 16 good boards on each board type](../../assets/p/pcb-shots.png)

![Caught defects: the true defect outlined on top, the model's heatmap below](../../assets/p/pcb-caught.png)

## Where it fails

This is a research baseline, not a production inspector. It misses about one defective board in four.

![Scores of good and defective boards against the limit for each board type](../../assets/p/pcb-scores.png)

*Defective boards below the line are missed. Good boards above it are false alarms.*

**Right answer, wrong place.** I also checked whether the hottest patch touches the real defect on the boards it caught. Overall it does on 224 of 305. On pcb4, the board type with the best score, it does on only 47 of 94: the cloth behind the board lights up too. The image-level score alone would have hidden that.

**Small melted spots and missing parts.** On pcb2 it caught 36 of 55 boards with melted spots and 11 of 19 with a missing part. An empty spot can look like normal bare board, and the method does not check whether a patch is in the right position.

![Missed defects: the true defect outlined on top, the model's heatmap below](../../assets/p/pcb-missed.png)

*Each example in both galleries is the median-scoring board of its group, not a hand-picked one.*

## What I would do next

- Score only the board, not the background.
- Set the limit from 100 good boards instead of 20. The 95th percentile should give about 5% false alarms, and 20 boards gave 12%.
- Compare patches only with the same position, to find missing parts.
- Compare DINOv2 with a MobileNetV3 baseline. Without one, these numbers do not show that DINOv2 is worth its cost.
- Test on my own boards.

Board photos come from [VisA](https://github.com/amazon-science/spot-diff) (Zou et al., ECCV 2022), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They were resized, and outlines or heatmaps were added.
