---
title: "PT-Map: Efficient Program Transformation Optimization for CGRA Mapping"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · PT-Map：面向 CGRA 映射的高效程序变换优化"
tags:
  - "DAC2024"
  - "Coarse-Grained Reconfigurable Array (CGRA)"
  - "Program Transformation"
  - "Graph Neural Network"
---

# PT-Map: Efficient Program Transformation Optimization for CGRA Mapping

**中文标题：** PT-Map：面向 CGRA 映射的高效程序变换优化

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Bizhao Shi, Tuo Dai, Jiaxi Zhang, Xuechao Wei, Guojie Luo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a14；[DOI](https://doi.org/10.1145/3649329.3656257)

## 英文摘要

Coarse-Grained Reconfigurable Array (CGRA) is a parallel architecture providing high energy efficiency and spatial-temporal reconfigurability. Beyond loop scheduling for throughput optimization, program transformation is also crucial in CGRA mapping to optimize overall performance and efficiency. However, existing studies on program transformation optimization face challenges in exploring the transformation space systematically and evaluating candidates efficiently, leading to sub-optimal results. To tackle these challenges, this paper introduces PT-Map, an efficient program transformation optimization framework for CGRA mapping. PT-Map defines a comprehensive transformation space and employs a CGRA-specialized top-down exploration approach. It also incorporates a bottom-up evaluation scheme using architectural parameters and a graph neural network-based predictive model. Experiments demonstrate that PT-Map achieves up to 2.95×/1.80× speedups and 59.0%/23.2% energy-delay-product (EDP) reductions over the state-of-the-art approaches MapZero and PBP, respectively.

## 中文摘要

粗粒度可重构阵列（CGRA）是一种并行架构，具有高能效以及时空可重构性。除用于吞吐优化的循环调度之外，程序变换在 CGRA 映射中同样至关重要，可用于优化整体性能与效率。然而，现有的程序变换优化研究在系统性地探索变换空间以及高效评估候选方案方面仍面临挑战，导致结果次优。为应对这些挑战，本文提出 PT-Map，一个面向 CGRA 映射的高效程序变换优化框架。PT-Map 定义了一个完备的变换空间，并采用 CGRA 专用的自顶向下探索方法。它还融合了一种自底向上的评估方案，该方案利用架构参数和一个基于图神经网络的预测模型。实验表明，PT-Map 相较于最先进方法 MapZero 和 PBP 分别实现了最高 2.95×/1.80× 的加速，以及 59.0%/23.2% 的能效延迟积（EDP）降低。

## 英文关键词

Coarse-Grained Reconfigurable Array (CGRA) ; Program Transformation ; Graph Neural Network ; Energy-Delay Product (EDP) ; Design Space Exploration

## 中文关键词

粗粒度可重构阵列（CGRA）；程序变换；图神经网络；能效延迟积（EDP）；设计空间探索

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
