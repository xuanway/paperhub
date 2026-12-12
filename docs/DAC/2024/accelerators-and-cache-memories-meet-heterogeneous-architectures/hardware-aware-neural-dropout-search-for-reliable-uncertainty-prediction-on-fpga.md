---
title: "Hardware-Aware Neural Dropout Search for Reliable Uncertainty Prediction on FPGA"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · 面向 FPGA 上可靠不确定性预测的硬件感知神经 Dropout 搜索"
tags:
  - "DAC2024"
  - "Bayesian neural network"
  - "neural dropout search"
  - "uncertainty quantification"
---

# Hardware-Aware Neural Dropout Search for Reliable Uncertainty Prediction on FPGA

**中文标题：** 面向 FPGA 上可靠不确定性预测的硬件感知神经 Dropout 搜索

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Zehuan Zhang, Hongxiang Fan, Mark Chen, Lukasz Dudziak, Wayne Luk

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a301；[DOI](https://doi.org/10.1145/3649329.3656528)

## 英文摘要

The increasing deployment of artificial intelligence (AI) for critical decision-making amplifies the necessity for trustworthy AI, where uncertainty estimation plays a pivotal role in ensuring trustworthiness. Dropout-based Bayesian Neural Networks (BayesNNs) are prominent in this field, offering reliable uncertainty estimates. Despite their effectiveness, existing dropout-based BayesNNs typically employ a uniform dropout design across different layers, leading to suboptimal performance. Moreover, as diverse applications require tailored dropout strategies for optimal performance, manually optimizing dropout configurations for various applications is both error-prone and labor-intensive. To address these challenges, this paper proposes a novel neural dropout search framework that automatically optimizes both the dropout-based BayesNNs and their hardware implementations on FPGA. We leverage one-shot supernet training with an evolutionary algorithm for efficient dropout optimization. A layer-wise dropout search space is introduced to enable the automatic design of dropout-based BayesNNs with heterogeneous dropout configurations. Extensive experiments demonstrate that our proposed framework can effectively find design configurations on the Pareto frontier. Compared to manually-designed dropout-based BayesNNs on GPU, our search approach produces FPGA designs that can achieve up to 33× higher energy efficiency. Compared to state-of-the-art FPGA designs of BayesNN, the solutions from our approach can achieve higher algorithmic performance and energy efficiency.

## 中文摘要

人工智能（AI）在关键决策中的日益广泛部署，凸显了对可信 AI 的需求，其中不确定性估计对确保可信性起着关键作用。基于 Dropout 的贝叶斯神经网络（BayesNN）在该领域表现突出，能够提供可靠的不确定性估计。尽管有效，现有基于 Dropout 的 BayesNN 通常在不同层采用统一的 Dropout 设计，导致性能次优。此外，由于不同应用需要定制化的 Dropout 策略才能达到最优性能，为各种应用手工优化 Dropout 配置既容易出错又耗费人力。为应对这些挑战，本文提出了一种新颖的神经 Dropout 搜索框架，可自动优化基于 Dropout 的 BayesNN 及其在 FPGA 上的硬件实现。我们利用一次性超网训练（one-shot supernet training）结合进化算法实现高效的 Dropout 优化。我们引入了逐层 Dropout 搜索空间，使得能够自动设计具有异构 Dropout 配置的基于 Dropout 的 BayesNN。大量实验表明，我们提出的框架能够有效地在帕累托前沿上找到设计配置。与在 GPU 上手工设计的基于 Dropout 的 BayesNN 相比，我们的搜索方法所生成的 FPGA 设计可实现高达 33× 的能效提升。与最先进的 FPGA BayesNN 设计相比，我们方法得到的方案可实现更高的算法性能和能效。

## 英文关键词

Bayesian neural network ; neural dropout search ; uncertainty quantification ; one-shot supernet training ; FPGA implementation

## 中文关键词

贝叶斯神经网络；神经 Dropout 搜索；不确定性量化；一次性超网训练；FPGA 实现

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
