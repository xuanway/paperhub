---
title: "TCCL: Discovering Better Communication Paths for PCIe GPU Clusters"
description: "ASPLOS 2024 · Session 1B · TCCL：为 PCIe GPU 集群发现更优通信路径"
tags:
  - "ASPLOS2024"
  - "Cluster"
  - "GPU"
  - "Collective communication"
---

# TCCL: Discovering Better Communication Paths for PCIe GPU Clusters

**中文标题：** TCCL：为 PCIe GPU 集群发现更优通信路径

**所属 Session：** [Session 1B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Heehoon Kim, Junyeol Ryu, Jaejin Lee

**来源：** ASPLOS 2024 第 3 卷，pp. 999–1015；[DOI](https://doi.org/10.1145/3620666.3651362)

## 英文摘要

Exploiting parallelism to train deep learning models requires GPUs to cooperate through collective communication primitives. While systems like DGX, equipped with proprietary interconnects, have been extensively studied, the systems where GPUs mainly communicate through PCIe have received limited attention. This paper introduces TCCL, a collective communication library designed explicitly for such systems. TCCL has three components: a profiler for multi-transfer performance measurement, a pathfinder to discover optimal communication paths, and a modified runtime of NCCL to utilize the identified paths. The focus is on ring-based collective communication algorithms that apply to popular communication operations in deep learning, such as AllReduce and AllGather. The evaluation results of TCCL on three different PCIe-dependent GPU clusters show that TCCL outperforms (up to ×2.07) the state-of-the-art communication libraries, NCCL and MSCCL. We also evaluate TCCL with DL training workloads with various combinations of parallelism types.

## 中文摘要

利用并行性来训练深度学习模型，需要 GPU 通过集合通信原语协同工作。虽然像 DGX 这样配备专用互连的系统已被广泛研究，但 GPU 主要经由 PCIe 通信的系统所受到的关注有限。本文提出 TCCL，一个专为此类系统设计的集合通信库。TCCL 包含三个组件：用于多传输性能测量的 profiler、用于发现最优通信路径的 pathfinder，以及一个经过修改的 NCCL 运行时以利用所识别出的路径。其关注重点是基于环的集合通信算法，这些算法适用于深度学习中常见的通信操作，例如 AllReduce 和 AllGather。TCCL 在三个不同的、依赖 PCIe 的 GPU 集群上的评估结果表明，TCCL 优于（最高 ×2.07）最先进的通信库 NCCL 和 MSCCL。我们还使用具有多种并行类型组合的深度学习训练负载对 TCCL 进行了评估。

## 英文关键词

Cluster ; GPU ; Collective communication ; PCIe

## 中文关键词

集群；GPU；集合通信；PCIe

[返回 Session 1B](index.md) · [ASPLOS 2024 主页](../index.md)