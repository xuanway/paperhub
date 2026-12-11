---
title: "Enhancing Collective Communication in MCM Accelerators for Deep Learning Training"
description: "HPCA 2024 · Distributed DNN & Training"
tags:
  - "HPCA2024"
  - "Distributed DNN & Training"
---

# Enhancing Collective Communication in MCM Accelerators for Deep Learning Training

**作者：** Sabuj Laskar, Pranati Majhi, Sungkeun Kim, Farabi Mahmud, Abdullah Muzahid, Eun Jung Kim（Texas A&M University）

**会议：** HPCA 2024，pp. 832–847；[DOI](https://doi.org/10.1109/HPCA57654.2024.00069)

---

## 中文标题

提升面向深度学习训练的多芯片模块加速器中的集合通信

## 英文摘要

With the widespread adoption of Deep Learning (DL) models, the demand for DL accelerator hardware has risen. On top of that, DL models are becoming massive in size. To accommodate those models, multi-chip-module (MCM) emerges as an effective approach for implementing large-scale DL accelerators. While MCMs have shown promising results for DL inference, its potential for Deep Learning Training remains largely unexplored. Current approaches fail to fully utilize available links in a mesh interconnection network of an MCM accelerator. To address this issue, we propose two novel AllReduce algorithms for mesh-based MCM accelerators - RingBiOdd and Three Tree Overlap (TTO). RingBiOdd is a ring-based algorithm that enhances the bandwidth of AllReduce by creating two unidirectional rings using bidirectional interconnects. On the other hand, TTO is a tree-based algorithm that improves AllReduce performance by overlapping data chunks. TTO constructs three topology-aware disjoint trees and runs different steps of the AllReduce operation in parallel. We present a detailed design and implementation of the proposed approaches. Our experimental results over seven DL models indicate that RingBiOdd achieves 50% and 8% training time reduction over unidirectional Ring AllReduce and MultiTree. Furthermore, TTO demonstrates 33% and 29% training time reduction over state-of-the-art MultiTree and Bidirectional Ring AllReduce, respectively.

## 中文摘要

随着深度学习（DL）模型的广泛采用，对 DL 加速器硬件的需求随之上升；同时 DL 模型规模也日益庞大。为容纳这类模型，多芯片模块（MCM）成为实现大规模 DL 加速器的一种有效途径。尽管 MCM 在 DL 推理上已展现良好结果，但其在深度学习训练方面的潜力仍基本未被探索。现有方案未能充分利用 MCM 加速器网格互连网络中可用的链路。为解决该问题，我们为基于网格的 MCM 加速器提出两种新颖的 AllReduce 算法——RingBiOdd 与三树重叠（Three Tree Overlap，TTO）。RingBiOdd 是一种基于环的算法，利用双向互连构造两个单向环，从而提升 AllReduce 的带宽。TTO 则是一种基于树的算法，通过重叠数据块改善 AllReduce 性能：TTO 构造三棵拓扑感知的不相交树，并行执行 AllReduce 操作的不同步骤。我们给出所提方法的详细设计与实现。在七个 DL 模型上的实验结果表明，RingBiOdd 相比单向 Ring AllReduce 与 MultiTree 分别减少 50% 与 8% 的训练时间；此外，TTO 相比最先进的 MultiTree 与双向 Ring AllReduce 分别减少 33% 与 29% 的训练时间。

## 英文关键词

MCMs; mesh; distributed deep learning; data parallel training; allreduce

## 中文关键词

多芯片模块；网格互连；分布式深度学习；数据并行训练；AllReduce

[返回 Session 7A](index.md) · [HPCA 2024 主页](../index.md)
