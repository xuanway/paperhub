---
title: "Dr. DNA: Combating Silent Data Corruptions in Deep Learning using Distribution of Neuron Activations"
description: "ASPLOS 2024 · Session 9C · Dr. DNA：利用神经元激活分布对抗深度学习中的静默数据损坏"
tags:
  - "ASPLOS2024"
  - "silent data corruption"
  - "neuron activation distribution"
  - "DNN reliability"
---

# Dr. DNA: Combating Silent Data Corruptions in Deep Learning using Distribution of Neuron Activations

**中文标题：** Dr. DNA：利用神经元激活分布对抗深度学习中的静默数据损坏

**所属 Session：** [Session 9C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Dongning Ma, Fred Lin, Alban Desmaison, Joel Coburn, Daniel Moore, Sriram Sankar, Xun Jiao

**来源：** ASPLOS 2024 第 3 卷，pp. 239–252；[DOI](https://doi.org/10.1145/3620666.3651349)

## 英文摘要

Deep neural networks (DNNs) have been widely-adopted in various safety-critical applications such as computer vision and autonomous driving. However, as technology scales and applications diversify, coupled with the increasing heterogeneity of underlying hardware architectures, silent data corruption (SDC) has been emerging as a pronouncing threat to the reliability of DNNs. Recent reports from industry hyperscalars underscore the difficulty in addressing SDC due to their “stealthy” nature and elusive manifestation. In this paper, we propose Dr. DNA, a novel approach to enhance the reliability of DNN systems by detecting and mitigating SDCs. Specifically, we formulate and extract a set of unique SDC signatures from the Distribution of Neuron Activations (DNA), based on which we propose early-stage detection and mitigation of SDCs during DNN inference. We perform an extensive evaluation across 3 vision tasks, 5 different datasets, and 10 different models, under 4 different error models. Results show that Dr. DNA achieves 100% SDC detection rate for most cases, 95% detection rate on average and >90% detection rate across all cases, representing 20% – 70% improvement over baselines. Dr. DNA can also mitigate the impact of SDCs by effectively recovering DNN model performance with <1% memory overhead and <2.5% latency overhead.

## 中文摘要

深度神经网络（DNN）已被广泛应用于计算机视觉和自动驾驶等各种安全关键应用中。然而，随着技术缩放和应用多样化，加之底层硬件架构异构性不断增强，静默数据损坏（SDC）已成为 DNN 可靠性的一个突出威胁。来自业界超大规模厂商的近期报告强调了应对 SDC 的困难，因为其「隐蔽」特性和难以捉摸的表现形式。在本文中，我们提出 Dr. DNA，一种通过检测和缓解 SDC 来增强 DNN 系统可靠性的新方法。具体而言，我们从神经元激活分布（DNA）中形式化并提取一组独特的 SDC 特征，并据此提出在 DNN 推理过程中对 SDC 进行早期检测和缓解。我们在 3 个视觉任务、5 个不同数据集、10 个不同模型以及 4 种不同错误模型下开展了广泛评估。结果表明，Dr. DNA 在大多数情况下实现 100% 的 SDC 检测率，平均检测率 95%，并且在所有情况下检测率均 >90%，相对于基线提升了 20% – 70%。Dr. DNA 还能通过以 <1% 的内存开销和 <2.5% 的延迟开销有效恢复 DNN 模型性能，从而缓解 SDC 的影响。

## 英文关键词

silent data corruption ; neuron activation distribution ; DNN reliability ; error detection ; error mitigation

## 中文关键词

静默数据损坏；神经元激活分布；DNN 可靠性；错误检测；错误缓解

[返回 Session 9C](index.md) · [ASPLOS 2024 主页](../index.md)