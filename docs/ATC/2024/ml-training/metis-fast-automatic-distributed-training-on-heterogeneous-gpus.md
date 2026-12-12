---
title: "Metis: Fast Automatic Distributed Training on Heterogeneous GPUs"
description: "ATC 2024 · ML Training · Metis：异构 GPU 上的快速自动分布式训练"
tags:
  - "ATC2024"
  - "distributed training"
  - "heterogeneous GPUs"
  - "automatic parallelism"
---

# Metis: Fast Automatic Distributed Training on Heterogeneous GPUs

**中文标题：** Metis：异构 GPU 上的快速自动分布式训练

**所属 Session：** [ML Training](index.md) · [ATC 2024](../index.md)

**作者：** Taegeon Um, Byungsoo Oh, Minyoung Kang, Woo-Yeon Lee, Goeun Kim, Dongseob Kim, Youngtaek Kim, Mohd Muzzammil, Myeongjae Jeon

**来源：** ATC 2024，pp. 563–578；[官方页面](https://www.usenix.org/conference/atc24/presentation/um)

## 英文摘要

As deep learning model sizes expand and new GPUs are released every year, the need for distributed training on heterogeneous GPUs rises to fully harness under-utilized low-end GPUs and reduce the cost of purchasing expensive high-end GPUs. In this paper, we introduce Metis, a system designed to automatically find efficient parallelism plans for distributed training on heterogeneous GPUs. Metis holistically optimizes several key system components, such as profiler, cost estimator, and planner, which were limited to single GPU types, to now efficiently leverage compute powers and memory capacities of diverse GPU types. This enables Metis to achieve fine-grained distribution of training workloads across heterogeneous GPUs, improving resource efficiency. However, the search space designed for automatic parallelism in this complexity would be prohibitively expensive to navigate. To address this issue, Metis develops a new search algorithm that efficiently prunes large search spaces and balances loads with heterogeneity-awareness, while preferring data parallelism over tensor parallelism within a pipeline stage to take advantage of its superior computation and communication trade-offs. Our evaluation with three large models (GPT-3, MoE, and Wide-Resnet) on combinations of three types of GPUs demonstrates that Metis finds better parallelism plans than traditional methods with 1.05 ∼ 8.43× training speed-up, while requiring less profiling searching time. Compared to the oracle planning that delivers the fastest parallel training, Metis finds near-optimal solutions while reducing profiling and search overheads by orders of magnitude.

## 中文摘要

随着深度学习模型规模扩大以及每年都有新 GPU 发布，跨异构 GPU 进行分布式训练的需求日益增长，以便充分利用未被充分使用的低端 GPU，并降低购买昂贵高端 GPU 的成本。本文提出 Metis，一个旨在为异构 GPU 上的分布式训练自动寻找高效并行方案的系统。Metis 整体性地优化了若干关键系统组件，例如 profiler、成本估算器与规划器，这些组件此前仅限于单一 GPU 类型，如今可高效利用多种 GPU 类型的算力与内存容量。这使 Metis 能够在异构 GPU 间细粒度地分配训练负载，提升资源效率。然而，在如此复杂度下为自动并行设计的搜索空间，遍历代价将高得难以承受。为解决该问题，Metis 提出一种新的搜索算法，可高效剪枝大规模搜索空间，并在考虑异构性的情况下平衡负载，同时在一个流水线阶段内更偏好数据并行而非张量并行，以利用其更优的计算与通信权衡。我们针对三种 GPU 的组合、使用三个大模型（GPT-3、MoE 与 Wide-Resnet）进行评估，结果表明 Metis 找到的并行方案优于传统方法，训练加速为 1.05 ∼ 8.43×，同时所需的 profiling 搜索时间更少。与给出最快并行训练的神谕（oracle）规划相比，Metis 找到近最优解，并把 profiling 与搜索开销降低数个数量级。

## 英文关键词

distributed training ; heterogeneous GPUs ; automatic parallelism ; cost estimator ; search space pruning

## 中文关键词

分布式训练；异构 GPU；自动并行；成本估算器；搜索空间剪枝

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
