---
title: "G-kway: Multilevel GPU-Accelerated k-way Graph Partitioner"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · G-kway：多层级 GPU 加速的 k 路图划分器"
tags:
  - "DAC2024"
  - "Graph Partitioning"
  - "GPU Acceleration"
  - "Multilevel Partitioning"
---

# G-kway: Multilevel GPU-Accelerated k-way Graph Partitioner

**中文标题：** G-kway：多层级 GPU 加速的 k 路图划分器

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Wan Luan Lee, Dian-Lun Lin, Tsung-Wei Huang, Shui Jiang, Tsung-Yi Ho, Yibo Lin, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a105；[DOI](https://doi.org/10.1145/3649329.3656238)

## 英文摘要

Graph partitioning is important for the design of many CAD algorithms. However, as the graph size continues to grow, graph partitioning becomes increasingly time-consuming. To overcome these challenges, we propose G-kway, an efficient multilevel GPU-accelerated 𝑘-way graph partitioner. G-kway introduces an effective union find-based coarsening and a novel independent set-based refinement algorithm to significantly accelerate both the coarsening and uncoarsening stages. Experimental results have shown that G-kway outperforms both the state-of-the-art CPU-based and GPU-based parallel partitioners with an average speedup of 8.6× and 3.8×, respectively, while achieving comparable partitioning quality.

## 中文摘要

图划分对许多 CAD 算法的设计至关重要。然而，随着图规模持续增长，图划分变得越来越耗时。为克服这些挑战，我们提出 G-kway，一个高效的多层级 GPU 加速 k 路图划分器。G-kway 引入了有效的基于并查集的粗化方法以及一种新颖的基于独立集的细化算法，显著加速了粗化与非粗化（uncoarsening）两个阶段。实验结果表明，G-kway 优于最先进的基于 CPU 和基于 GPU 的并行划分器，平均加速分别为 8.6× 和 3.8×，同时取得了可比拟的划分质量。

## 英文关键词

Graph Partitioning ; GPU Acceleration ; Multilevel Partitioning ; Union-Find Coarsening ; Independent Set Refinement

## 中文关键词

图划分；GPU 加速；多层级划分；并查集粗化；独立集细化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
