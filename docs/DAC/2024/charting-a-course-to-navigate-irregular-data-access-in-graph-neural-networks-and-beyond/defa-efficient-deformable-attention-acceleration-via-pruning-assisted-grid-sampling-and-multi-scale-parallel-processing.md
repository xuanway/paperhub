---
title: "DEFA: Efficient Deformable Attention Acceleration via Pruning-Assisted Grid-Sampling and Multi-Scale Parallel Processing"
description: "DAC 2024 · Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond! · DEFA：通过剪枝辅助的网格采样与多尺度并行处理实现高效可变形注意力加速"
tags:
  - "DAC2024"
  - "Transformer"
  - "Deformable Attention"
  - "Pruning"
---

# DEFA: Efficient Deformable Attention Acceleration via Pruning-Assisted Grid-Sampling and Multi-Scale Parallel Processing

**中文标题：** DEFA：通过剪枝辅助的网格采样与多尺度并行处理实现高效可变形注意力加速

**所属 Session：** [Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond!](index.md) · [DAC 2024](../index.md)

**作者：** Yansong Xu, Dongxu Lyu, Zhenyu Li, Yuzhou Chen, Zilong Wang, Gang Wang, Zhican Wang, Haomin Li, Guanghui He

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a24；[DOI](https://doi.org/10.1145/3649329.3657328)

## 英文摘要

Multi-scale deformable attention (MSDeformAttn) has emerged as a key mechanism in various vision tasks, demonstrating explicit superiority attributed to multi-scale grid-sampling. However, this newly introduced operator incurs irregular data access and enormous memory requirement, leading to severe PE underutilization. Meanwhile, existing approaches for attention acceleration cannot be directly applied to MSDeformAttn due to lack of support for this distinct procedure. Therefore, we propose a dedicated algorithm-architecture co-design dubbed DEFA, the first-ofits-kind method for MSDeformAttn acceleration. At the algorithm level, DEFA adopts frequency-weighted pruning and probabilityaware pruning for feature maps and sampling points respectively, alleviating the memory footprint by over 80%. At the architecture level, it explores the multi-scale parallelism to boost the throughput significantly and further reduces the memory access via fine-grained layer fusion and feature map reusing. Extensively evaluated on representative benchmarks, DEFA achieves 10.1-31.9× speedup and 20.3-37.7× energy efficiency boost compared to powerful GPU platforms. It also rivals the related accelerators by 2.2-3.7× energy efficiency improvement while providing pioneering support of MS-DeformAttn.

## 中文摘要

多尺度可变形注意力（MSDeformAttn）已成为多种视觉任务中的关键机制，凭借多尺度网格采样展现出明显的优越性。然而，这一新引入的算子会带来不规则的数据访问与巨大的内存需求，导致严重的 PE 利用率不足。同时，现有的注意力加速方法由于缺乏对这一独特流程的支持，无法直接应用于 MSDeformAttn。因此，我们提出一种专门的算法-架构协同设计，命名为 DEFA，这是首个针对 MSDeformAttn 加速的方法。在算法层面，DEFA 分别对特征图与采样点采用频率加权剪枝与概率感知剪枝，将内存占用减少超过 80%。在架构层面，它探索多尺度并行以显著提升吞吐量，并通过细粒度层融合与特征图复用来进一步降低内存访问。在代表性基准上的广泛评估表明，DEFA 相比强大的 GPU 平台取得了 10.1–31.9× 的加速和 20.3–37.7× 的能效提升。它还在提供 MS-DeformAttn 开创性支持的同时，相比相关加速器取得了 2.2–3.7× 的能效提升。

## 英文关键词

Transformer ; Deformable Attention ; Pruning ; Domain-Specific Acceleration ; Grid-Sampling

## 中文关键词

Transformer；可变形注意力；剪枝；领域专用加速；网格采样

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
