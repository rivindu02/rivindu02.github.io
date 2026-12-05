---
title: DoRA versus LoRA on a vision-language model
result: Tests whether DoRA's learning-pattern claim from NLP holds for SmolVLM-256M on document VQA, per tower, with paired bootstrap tests.
summary: Two parameter-efficient fine-tuning studies in one free Colab session. Full fine-tuning, LoRA and DoRA on SmolVLM-256M, and LoRA for tool calling with Qwen2.5-0.5B.
category: perception
period: 2026
role: Solo coursework, EN4554 Deep Learning for Vision
stack: [PyTorch, PEFT, SmolVLM, Qwen2.5]
repo: https://github.com/rivindu02/parameter-efficient-finetuning
coursework: true
order: 15
---

- Magnitude and direction changes recorded per layer at 8 checkpoints for the vision encoder, connector and language model.
- DocVQA ANLS on 300 validation questions: zero-shot 52.2, LoRA 56.7 (+4.6, 95% CI +0.7 to +8.5).
- Tower ablations: DoRA on the vision encoder only, and on the language model only.
