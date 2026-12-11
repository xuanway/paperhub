---
title: "Flagger: Cooperative Acceleration for Large-Scale Cross-Silo Federated Learning Aggregation"
description: "ISCA 2024 · Session 8A · Flagger：面向大规模跨孤岛联邦学习聚合的协同加速"
tags:
  - "ISCA2024"
  - "Federated Learning"
  - "Accelerators"
  - "Aggregation"
---

# Flagger: Cooperative Acceleration for Large-Scale Cross-Silo Federated Learning Aggregation

**中文标题：** Flagger：面向大规模跨孤岛联邦学习聚合的协同加速

**所属 Session：** [Session 8A](index.md) · [ISCA 2024](../index.md)

**作者：** Xiurui Pan, Yuda An, Shengwen Liang, Bo Mao, Mingzhe Zhang, Qiao Li, Myoungsoo Jung, Jie Zhang

**来源：** ISCA 2024，pp. 915–930；[DOI](https://doi.org/10.1109/ISCA59077.2024.00071)

## 英文摘要

Cross-silo federated learning (FL) leverages homomorphic encryption (HE) to obscure the model updates from the clients. However, HE poses the challenges of complex cryptographic computations and inflated ciphertext sizes. As cross-silo FL scales to accommodate larger models and more clients, the overheads of HE can overwhelm a CPU-centric aggregator architecture, including excessive network traffic, enormous data volume, intricate computations, and redundant data movements. Tackling these issues, we propose Flagger, an efficient and high-performance FL aggregator. Flagger meticulously integrates the data processing unit (DPU) with computational storage drives (CSD), employing these two distinct near-data processing (NDP) accelerators as a holistic architecture to collaboratively enhance FL aggregation. With the delicate delegation of complex FL aggregation tasks, we build Flagger-DPU and Flagger-CSD to exploit both in-network and in-storage HE acceleration to streamline FL aggregation. We also implement Flagger-Run-time, a dedicated software layer, to coordinate NDP accelerators and enable direct peer-to-peer data exchanges, markedly reducing data migration burdens. Our evaluation results reveal that Flagger expedites the aggregation in FL training iterations by 436% on average, compared with traditional CPU-centric aggregators.

## 中文摘要

跨孤岛联邦学习（cross-silo federated learning，FL）利用同态加密（homomorphic encryption，HE）来对来自各个客户端（client）的模型更新（model update）加以遮蔽隐藏。然而，同态加密带来了两方面的挑战，即复杂的密码学计算（cryptographic computation）与被膨胀了的密文尺寸（ciphertext size）。随着跨孤岛联邦学习的规模扩展到要容纳更大的模型以及更多的客户端，同态加密的各项开销会压垮以 CPU 为中心的聚合器（CPU-centric aggregator）架构，这些开销包括过量的网络流量（network traffic）、庞大的数据量（data volume）、繁复的计算（computation）以及冗余的数据移动（data movement）。针对这些问题，我们提出 Flagger，这是一种高效且高性能的联邦学习聚合器。Flagger 十分细致地将数据处理器（data processing unit，DPU）与计算存储驱动器（computational storage drive，CSD）集成在一起，把这两类各不相同的近数据处理（near-data processing，NDP）加速器作为一个统一的整体架构来使用，以协同地增强联邦学习的聚合过程。通过对复杂的联邦学习聚合任务进行细致的委派与划分，我们构建了 Flagger-DPU 与 Flagger-CSD，以便同时利用网内（in-network）与存内（in-storage）的同态加密加速来精简联邦学习的聚合流程。我们还实现了 Flagger-Runtime 这一专用的软件层，用以协调各个近数据处理加速器，并支持直接的端到端对等（peer-to-peer）数据交换，从而显著地减轻了数据迁移（data migration）的负担。我们的评估结果显示，与传统以 CPU 为中心的聚合器相比，Flagger 将联邦学习训练迭代（training iteration）中的聚合过程平均加速了 436%。

## 英文关键词

（原文未给出关键词）

## 中文关键词

跨孤岛联邦学习；同态加密；近数据处理；计算存储驱动器；聚合加速

[返回 Session 8A](index.md) · [ISCA 2024 主页](../index.md)
