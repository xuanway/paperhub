---
title: "OPER: Optimality-Guided Embedding Table Parallelization for Large-scale Recommendation Model"
description: "ATC 2024 · ML-System Co-Design · OPER：面向大规模推荐模型的最优性引导嵌入表并行化"
tags:
  - "ATC2024"
  - "embedding tables"
  - "recommendation models"
  - "parallelization"
---

# OPER: Optimality-Guided Embedding Table Parallelization for Large-scale Recommendation Model

**中文标题：** OPER：面向大规模推荐模型的最优性引导嵌入表并行化

**所属 Session：** [ML-System Co-Design](index.md) · [ATC 2024](../index.md)

**作者：** Zheng Wang, Yuke Wang, Boyuan Feng, Guyue Huang, Dheevatsa Mudigere, Bharath Muthiah, Ang Li, Yufei Ding

**来源：** ATC 2024，pp. 667–682；[官方页面](https://www.usenix.org/conference/atc24/presentation/wang)

## 英文摘要

The deployment of Deep Learning Recommendation Models (DLRMs) involves the parallelization of extra-large embedding tables (EMTs) on multiple GPUs. Existing works overlook the input-dependent behavior of EMTs and parallelize them in a coarse-grained manner, resulting in unbalanced workload distribution and inter-GPU communication. To this end, we propose OPER, an algorithm-system codesign with OPtimality-guided Embedding table parallelization for large-scale Recommendation model training and inference. The core idea of OPER is to explore the connection between DLRM inputs and the efficiency of distributed EMTs, aiming to provide a near-optimal parallelization strategy for EMTs. Specifically, we conduct an in-depth analysis of various types of EMTs parallelism and propose a heuristic search algorithm to efficiently approximate an empirically near-optimal EMT parallelization. Furthermore, we implement a distributed shared memory-based system, which supports the lightweight but complex computation and communication pattern of fine-grained EMT parallelization, effectively converting theoretical improvements into real speedups. Extensive evaluation shows that OPER achieves 2.3× and 4.0× speedup on average in training and inference, respectively, over state-of-the-art DLRM frameworks.

## 中文摘要

深度推荐模型（DLRM）的部署涉及在多个 GPU 上对超大嵌入表（EMT）进行并行化。现有工作忽略了 EMT 依赖输入的行为，采用粗粒度方式对其进行并行化，导致工作负载分布不均与 GPU 间通信。为此，我们提出 OPER，一种以最优性为引导的嵌入表并行化算法-系统协同设计，用于大规模推荐模型的训练与推理。OPER 的核心思想是探索 DLRM 输入与分布式 EMT 效率之间的联系，力求为 EMT 提供近最优的并行化策略。具体而言，我们深入分析了各类 EMT 并行方式，并提出一种启发式搜索算法，以高效逼近经验上的近最优 EMT 并行化。此外，我们实现了一个基于分布式共享内存的系统，支持细粒度 EMT 并行化所需的轻量但复杂的计算与通信模式，有效地把理论改进转化为真实加速。大量评估表明，与最先进的 DLRM 框架相比，OPER 在训练与推理上分别平均实现 2.3× 与 4.0× 的加速。

## 英文关键词

embedding tables ; recommendation models ; parallelization ; distributed shared memory ; algorithm-system co-design

## 中文关键词

嵌入表；推荐模型；并行化；分布式共享内存；算法-系统协同设计

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
