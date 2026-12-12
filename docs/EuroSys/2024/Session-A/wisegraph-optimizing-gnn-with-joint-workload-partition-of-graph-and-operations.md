---
title: "WiseGraph: Optimizing GNN with Joint Workload Partition of Graph and Operations"
description: "EuroSys 2024 · Session A · WiseGraph：联合划分图数据与算子以优化 GNN"
tags:
  - "EuroSys2024"
  - "Efficient training method"
  - "Graph neural network"
  - "Parallelism"
---

# WiseGraph: Optimizing GNN with Joint Workload Partition of Graph and Operations

**中文标题：** WiseGraph：联合划分图数据与算子以优化 GNN

**所属 Session：** [Session A](index.md) · [EuroSys 2024](../index.md)

**作者：** Kezhao Huang, Jidong Zhai, Liyan Zheng, Haojie Wang, Yuyang Jin, Qihao Zhang, Runqing Zhang（Tsinghua University）；Zhen Zheng（Microsoft）；Youngmin Yi（University of Seoul）；Xipeng Shen（North Carolina State University）

**来源：** EuroSys 2024，pp. 1–17；[DOI](https://doi.org/10.1145/3627703.3650063)

## 英文摘要

Graph Neural Network (GNN) has emerged as an important workload for learning on graphs. With the size of graph data and the complexity of GNN model architectures increasing, developing an efficient GNN system grows more important. As GNN has heavy neural computation workloads on a large graph, it is crucial to partition the entire workload into smaller parts for parallel execution and optimization. However, existing approaches separately partition graph data and GNN operations, resulting in inefficiency and large data movement overhead. To address this problem, we present WiseGraph, a GNN training framework exploring the joint optimization space of graph data partition and GNN operation partition. To bridge the gap between the two classes of partitions, we propose a workload abstraction tailored to GNN, g Task, which can not only describe existing GNN partition strategies as special cases but also exploit new optimization opportunities. Based on g Tasks, WiseGraph effectively generates partition plans adaptive to input graph data and GNN models. Evaluation on five typical GNN models shows that WiseGraph outperforms existing GNN frameworks by 2.04× and 2.22× for single and multiple GPU training. WiseGraph is publicly available at https://github.com/xxcclong/Cx GNN-Compute/.

## 中文摘要

图神经网络（GNN）已成为图学习领域的重要工作负载。随着图数据规模与 GNN 模型架构复杂度的不断增长，构建高效的 GNN 系统愈发重要。由于 GNN 在大图上承载了沉重的神经计算负载，将整体工作负载切分为更小的部分以并行执行和优化就显得至关重要。然而，现有方法将图数据划分与 GNN 算子划分彼此割裂，导致效率低下与大量数据搬移开销。为解决该问题，本文提出 WiseGraph：一个探索图数据划分与 GNN 算子划分联合优化空间的 GNN 训练框架。为打通这两类划分之间的鸿沟，作者提出一种为 GNN 量身定制的工作负载抽象 gTask，它既能将现有 GNN 划分策略表述为其特例，又能发掘新的优化机会。基于 gTasks，WiseGraph 可有效地生成适配输入图数据与 GNN 模型的划分方案。在五个典型 GNN 模型上的评估表明，WiseGraph 在单 GPU 与多 GPU 训练下分别较现有 GNN 框架取得 2.04× 与 2.22× 的加速。WiseGraph 已开源于 https://github.com/xxcclong/CxGNN-Compute/。

## 英文关键词

Efficient training method; Graph neural network; Parallelism

## 中文关键词

高效训练方法；图神经网络；并行性

## 代码与研究制品

- 代码仓库：[https://github.com/xxcclong/CxGNN-Compute/](https://github.com/xxcclong/CxGNN-Compute/)

以上入口来自论文正文或 Artifact 附录。

[返回 Session A](index.md) · [EuroSys 2024 主页](../index.md)
