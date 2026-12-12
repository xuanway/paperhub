---
title: "Oltron: Algorithm-Hardware Co-design for Outlier-Aware Quantization of LLMs with Inter- /Intra-Layer Adaptation"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · Oltron：面向 LLM 离群值感知量化并具备层间/层内自适应的软硬件协同设计"
tags:
  - "DAC2024"
  - "Outlier-Aware Quantization"
  - "Large Language Models (LLMs)"
  - "Mixed-Precision Quantization"
---

# Oltron: Algorithm-Hardware Co-design for Outlier-Aware Quantization of LLMs with Inter- /Intra-Layer Adaptation

**中文标题：** Oltron：面向 LLM 离群值感知量化并具备层间/层内自适应的软硬件协同设计

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Chenhao Xue, Chen Zhang, Xun Jiang, Gao Zhu, Tianya, Yibo Lin, Guangyu Sun

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a31；[DOI](https://doi.org/10.1145/3649329.3656221)

## 英文摘要

In Large Language Models (LLMs), outliers are identified by a small number of values with exceptionally high magnitudes, critically affecting model accuracy. Researchers have proposed several mixed-precision quantization techniques to manage these activation outliers. These approaches, employing value-wise outlier granularity, face challenges in balancing model accuracy with hardware efficiency. To address this issue, we capitalize on the observation that activation outliers of LLMs typically cluster within specific channels. Consequently, we introduce Oltron, a comprehensive software/hardware co-design strategy for outlier-aware quantization of LLMs with inter-/intra-layer adaptation. Our method includes three key innovations: firstly, a novel quantization algorithm that identifies the optimal ratio of outliers across different layers and channel groups within a layer; secondly, a reconfigurable architecture that adapts to inter- and intra-layer distributions; and thirdly, a tile-based dataflow optimizer that intricately arranges complex computations and memory access for mixed-precision tensors. Oltron outperforms the state-of-the-art outlier-aware accelerator, OliVe, achieving a 1.9x performance boost and 1.6x greater energy efficiency, while also enhancing model accuracy.

## 中文摘要

在大型语言模型（LLM）中，离群值（outlier）是指少数幅值异常高的数值，会严重影响模型精度。研究者已提出若干混合精度量化技术来管理这些激活离群值。这些采用逐值（value-wise）离群值粒度的方案，在平衡模型精度与硬件效率方面面临挑战。为解决该问题，我们利用这样一个观察：LLM 的激活离群值通常聚集在特定通道内。因此，我们提出 Oltron，一种面向 LLM 离群值感知量化并具备层间/层内自适应的完整软硬件协同设计策略。我们的方法包含三项关键创新：首先是一种新颖的量化算法，可确定不同层之间以及层内不同通道组之间的最优离群值比例；其次是一种可重构架构，能够适应层间与层内的分布差异；第三是一种基于瓦片（tile）的数据流优化器，精细地安排混合精度张量的复杂计算与内存访问。相较于最先进的离群值感知加速器 OliVe，Oltron 实现了 1.9 倍的性能提升与 1.6 倍的能效提升，同时还能提高模型精度。

## 英文关键词

Outlier-Aware Quantization ; Large Language Models (LLMs) ; Mixed-Precision Quantization ; Software-Hardware Co-design ; Tile-Based Dataflow

## 中文关键词

离群值感知量化；大型语言模型（LLM）；混合精度量化；软硬件协同设计；基于瓦片的数据流

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
