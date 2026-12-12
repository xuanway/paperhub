---
title: "Cocco: Hardware-Mapping Co-Exploration towards Memory Capacity-Communication Optimization"
description: "ASPLOS 2024 · Session 3D · Cocco：面向内存容量-通信优化的硬件-映射协同探索"
tags:
  - "ASPLOS2024"
  - "Design space exploration"
  - "Memory"
  - "Graph analysis"
---

# Cocco: Hardware-Mapping Co-Exploration towards Memory Capacity-Communication Optimization

**中文标题：** Cocco：面向内存容量-通信优化的硬件-映射协同探索

**所属 Session：** [Session 3D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhanhong Tan, Zijian Zhu, Kaisheng Ma

**来源：** ASPLOS 2024 第 1 卷，pp. 69–84；[DOI](https://doi.org/10.1145/3617232.3624865)

## 英文摘要

Memory is a critical design consideration in current data-intensive DNN accelerators, as it profoundly determines energy consumption, bandwidth requirements, and area costs. As DNN structures become more complex, a larger on-chip memory capacity is required to reduce data movement overhead, but at the expense of silicon costs. Some previous works have proposed memory-oriented optimizations, such as different data reuse and layer fusion schemes. However, these methods are not general and potent enough to cope with various graph structures. In this paper, we explore the intrinsic connection between network structures and memory features to optimize both hardware and mapping. First, we introduce a graph-level execution scheme with a corresponding dataflow and memory management method. This scheme enables the execution of arbitrary graph patterns with high data reuse and low hardware overhead. Subsequently, we propose Cocco, a hardware-mapping co-exploration framework leveraging graph-level features of networks. It aims to minimize communication overhead, such as energy consumption and bandwidth requirements, with a smaller memory capacity. We formulate the graph-partition scheduling and memory configuration search as an optimization problem and employ a genetic-based method to achieve efficient co-exploration for large and irregular networks. Experiments demonstrate that Cocco obtains lower external memory access, lower bandwidth requirements, and more stable optimization for graph partition compared to the greedy algorithm and dynamic programming introduced in prior works. Cocco also reduces the costs by 1.89% to 50.33% using co-exploration compared to other typical methods.

## 中文摘要

内存是当前数据密集型 DNN 加速器中的关键设计考量，因为它深刻地决定了能耗、带宽需求与面积成本。随着 DNN 结构变得更复杂，需要更大的片上内存容量来减少数据搬运开销，但这以硅成本为代价。一些此前工作提出了面向内存的优化，例如不同的数据复用与层融合方案。然而这些方法不够通用和有力，难以应对各种图结构。在本文中，我们探索网络结构与内存特性之间的内在联系，以同时优化硬件与映射。首先，我们引入一种图级执行方案，并配有相应的数据流与内存管理方法。该方案能够以高数据复用和低硬件开销执行任意图模式。随后，我们提出 Cocco，一个利用网络图级特征的硬件-映射协同探索框架。它以更小的内存容量为目标，最小化通信开销，例如能耗与带宽需求。我们将图划分调度与内存配置搜索形式化为一个优化问题，并采用基于遗传的方法，对大规模且不规则的网络实现高效的协同探索。实验表明，相比此前工作引入的贪心算法与动态规划，Cocco 获得更低的外部内存访问、更低的带宽需求以及更稳定的图划分优化。与其他典型方法相比，Cocco 通过协同探索将成本降低 1.89% 至 50.33%。

## 英文关键词

Design space exploration ; Memory ; Graph analysis ; Subgraph ; Genetic algorithm ; Deep learning accelerator

## 中文关键词

设计空间探索；内存；图分析；子图；遗传算法；深度学习加速器

[返回 Session 3D](index.md) · [ASPLOS 2024 主页](../index.md)