---
title: "PMP: Pattern Morphing-based Memory Partitioning in High-Level Synthesis"
description: "DAC 2024 · HLS & Emerging Techniques for Synthesis · PMP：高层次综合中基于模式变形的内存划分"
tags:
  - "DAC2024"
  - "High-Level Synthesis"
  - "Memory Partitioning"
  - "Pattern Morphing"
---

# PMP: Pattern Morphing-based Memory Partitioning in High-Level Synthesis

**中文标题：** PMP：高层次综合中基于模式变形的内存划分

**所属 Session：** [HLS & Emerging Techniques for Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Dajiang Liu, Decai Pan, Xiao Xiong, Jiaxing Shang, Shouyi YIN

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a205；[DOI](https://doi.org/10.1145/3649329.3658239)

## 英文摘要

Memory partitioning is a widely used technique to reduce access conflicts on multi-bank memory in high-level synthesis. Previous memory partitioning methods mainly focus on a given access pattern extracted from stencil applications. Restricted by the pattern shape, these methods are prone to sub-optimal bank numbers or large overhead on address generation. In this work, we propose a pattern-morphing-based memory partitioning method, PMP, that only requires reduced hyperplane families to achieve the minimal bank number. To reduce the side effect of extra data padding, an integer linear programming problem is formulated for pattern morphing. Compared to the previous hyperplane-based memory partitioning, the experimental results show that our approach could achieve the optimal partition factor while saving 22% in LUTs, 21% in FlipFlops, 10% in DSPs, and 40% in memory overhead, on average.

## 中文摘要

内存划分是高层次综合中用于减少多体（multi-bank）内存访问冲突的一项广泛使用的技术。以往的内存划分方法主要针对从模板（stencil）应用中提取的给定访问模式。受限于模式形状，这些方法容易得到次优的体数量，或在地址生成上产生较大开销。在本工作中，我们提出一种基于模式变形的内存划分方法 PMP，它仅需缩减后的超平面族即可达到最小的体数量。为减少额外数据填充的副作用，我们为模式变形构建了一个整数线性规划问题。与以往基于超平面的内存划分方法相比，实验结果表明，我们的方法可在获得最优划分因子的同时，平均节省 22% 的 LUT、21% 的触发器（FlipFlop）、10% 的 DSP 以及 40% 的内存开销。

## 英文关键词

High-Level Synthesis ; Memory Partitioning ; Pattern Morphing ; Hyperplane Family ; Bank Number

## 中文关键词

高层次综合；内存划分；模式变形；超平面族；体数量

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
