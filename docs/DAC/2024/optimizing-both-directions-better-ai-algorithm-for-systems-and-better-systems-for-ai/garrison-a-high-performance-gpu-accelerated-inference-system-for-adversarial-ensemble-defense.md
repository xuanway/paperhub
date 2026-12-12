---
title: "Garrison: A High-Performance GPU-Accelerated Inference System for Adversarial Ensemble Defense"
description: "DAC 2024 · Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI · Garrison：面向对抗集成防御的高性能 GPU 加速推理系统"
tags:
  - "DAC2024"
  - "adversarial ensemble defense"
  - "Multi-Instance GPUs"
  - "GPU partitioning"
---

# Garrison: A High-Performance GPU-Accelerated Inference System for Adversarial Ensemble Defense

**中文标题：** Garrison：面向对抗集成防御的高性能 GPU 加速推理系统

**所属 Session：** [Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI](index.md) · [DAC 2024](../index.md)

**作者：** Yan Wang, Xingbin Wang, Zechao Lin, Yulan Su, Sisi Zhang, Rui Hou, Dan Meng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a5；[DOI](https://doi.org/10.1145/3649329.3654810)

## 英文摘要

In the face of huge threats from adversarial attacks, developing an efficient defense mechanism is crucial for deep learning systems. Adversarial ensemble defense method is one of the most effective techniques for defending against adversarial attacks, which constructs ensembles of multiple DNNs to improve model's robustness. However, deploying ensemble defense methods on existing DNN inference systems is inefficient and impractical due to their dynamics and randomness. To this end, we propose an inference system for adversarial ensemble defense called Garrison, which can deliver robust and low-latency predictions using Multi-Instance GPUs. Garrison employs a multi-granularity GPU partitioning strategy, optimizing hardware utilization by capitalizing on the intrinsic heterogeneity of GPUs. It also integrates a reinforcement learning-based scheduling mechanism, enabling random ensemble of diverse defense models to enhance robustness while maintaining bounded latency. Our evaluations show that Garrison can improve adversarial robustness by up to 24.5%, while accelerating ensemble inference by up to 6.6× compared to the state-of-the-art inference framework.

## 中文摘要

面对对抗攻击带来的巨大威胁，开发高效的防御机制对深度学习系统至关重要。对抗集成防御方法是抵御对抗攻击最有效的技术之一，它通过构建多个 DNN 的集成来提升模型的鲁棒性。然而，由于集成防御方法具有动态性与随机性，在现有 DNN 推理系统上部署这些方法既低效又不实用。为此，我们提出一种名为 Garrison 的对抗集成防御推理系统，它利用多实例 GPU（Multi-Instance GPU）给出鲁棒且低延迟的预测。Garrison 采用多粒度 GPU 划分策略，借助 GPU 固有的异构性来优化硬件利用率。它还集成了基于强化学习的调度机制，能够对多种防御模型进行随机集成，从而在保持延迟有界的同时增强鲁棒性。我们的评估表明，与最先进的推理框架相比，Garrison 可将对抗鲁棒性提升高达 24.5%，同时将集成推理加速高达 6.6×。

## 英文关键词

adversarial ensemble defense ; Multi-Instance GPUs ; GPU partitioning ; reinforcement learning scheduling ; inference system

## 中文关键词

对抗集成防御；多实例 GPU；GPU 划分；强化学习调度；推理系统

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
