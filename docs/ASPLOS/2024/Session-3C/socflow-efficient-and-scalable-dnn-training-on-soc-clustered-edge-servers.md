---
title: "SoCFlow: Efficient and Scalable DNN Training on SoC-Clustered Edge Servers"
description: "ASPLOS 2024 · Session 3C · SoCFlow：在 SoC 集群边缘服务器上高效可扩展地训练 DNN"
tags:
  - "ASPLOS2024"
  - "SoC-Cluster"
  - "distributed machine learning"
  - "mixed precision training"
---

# SoCFlow: Efficient and Scalable DNN Training on SoC-Clustered Edge Servers

**中文标题：** SoCFlow：在 SoC 集群边缘服务器上高效可扩展地训练 DNN

**所属 Session：** [Session 3C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Daliang Xu, Mengwei Xu, Chiheng Lou, Li Zhang, Gang Huang, Xin Jin, Xuanzhe Liu

**来源：** ASPLOS 2024 第 1 卷，pp. 368–385；[DOI](https://doi.org/10.1145/3617232.3624847)

## 英文摘要

SoC-Cluster, a novel server architecture composed of massive mobile system-on-chips (SoCs), is gaining popularity in industrial edge computing due to its energy efficiency and compatibility with existing mobile applications. However, we observe that the deployed SoC-Cluster servers are not fully utilized, because the hosted workloads are mostly user-triggered and have significant tidal phenomena. To harvest the free cycles, we propose to co-locate deep learning tasks on them. We present SoCFlow, the first framework that can efficiently train deep learning models on SoC-Cluster. To deal with the intrinsic inadequacy of commercial SoC-Cluster servers, SoCFlow incorporates two novel techniques: (1) the group-wise parallelism with delayed aggregation that can train deep learning models fast and scalably without being influenced by the network bottleneck; (2) the data-parallel mixed-precision training algorithm that can fully unleash the heterogeneous processors’ capability of mobile SoCs. We have fully implemented SoCFlow and demonstrated its effectiveness through extensive experiments. The experiments show that SoCFlow significantly and consistently outperforms all baselines regarding the training speed while preserving the convergence accuracy, e.g., 1.6×–740× convergence speedup with 32 SoCs. Compared to commodity GPU (NVIDIA V100) under the same power budget, SoCFlow achieves comparable training speed but reduces energy consumption by 2.31×–10.23× with the same convergence accuracy.

## 中文摘要

SoC 集群是一种由大量移动片上系统（SoC）组成的新颖服务器架构，由于其能效以及与现有移动应用的兼容性，在工业边缘计算中正日益流行。然而我们观察到，已部署的 SoC 集群服务器并未被充分利用，因为其上承载的负载大多是用户触发的，并且具有显著的潮汐现象。为利用这些空闲周期，我们提出将深度学习任务共置其上。我们提出 SoCFlow，第一个能在 SoC 集群上高效训练深度学习模型的框架。为应对商用 SoC 集群服务器固有的不足，SoCFlow 融入了两项新颖技术：（1）带延迟聚合的组内并行，能够快速且可扩展地训练深度学习模型，而不受网络瓶颈的影响；（2）数据并行混合精度训练算法，能够充分释放移动 SoC 异构处理器的能力。我们完整实现了 SoCFlow，并通过大量实验证明了其有效性。实验表明，SoCFlow 在保持收敛精度的同时，在训练速度上显著且持续地优于所有基线，例如在 32 个 SoC 上取得 1.6×–740× 的收敛加速。在相同功耗预算下与商用 GPU（NVIDIA V100）相比，SoCFlow 在相同收敛精度下取得可比的训练速度，但能耗降低 2.31×–10.23×。

## 英文关键词

SoC-Cluster ; distributed machine learning ; mixed precision training

## 中文关键词

SoC 集群；分布式机器学习；混合精度训练

[返回 Session 3C](index.md) · [ASPLOS 2024 主页](../index.md)