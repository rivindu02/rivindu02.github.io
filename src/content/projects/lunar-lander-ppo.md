---
title: Lunar Lander PPO with reward shaping
result: Potential-based tilt shaping raised mean held-out return from 217.06 to 251.62 over three seeds, without speeding up learning.
summary: CPU-trained PPO for Gymnasium LunarLander-v3, compared with random actions and with a shaped reward under equal training budgets.
category: perception
period: 2026
role: Solo project
stack: [PPO, Gymnasium, Python]
metrics:
  - value: "251.62"
    label: mean held-out return, tilt-shaped PPO
  - value: "217.06"
    label: baseline PPO
repo: https://github.com/rivindu02/lunar-lander-rl
video:
  name: lander
  alt: Side-by-side landing attempts by baseline PPO and tilt-shaped PPO from the same start.
order: 13
---

- Three training seeds per condition and a held-out evaluation set chosen in advance.
- Potential-based shaping, so the optimal policy is unchanged in theory; the experiment measures whether it helps in practice.
- Shaping improved final performance by 34.56 points but did not improve the predefined learning-speed metric. Both results are reported.
