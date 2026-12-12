---
title: "Optimizing Distributed ML Communication with Fused Computation-Collective Operations"
description: "SC 2024 · Communication Optimization for ML · 利用融合的计算-集合通信操作优化分布式机器学习通信"
tags:
  - "SC2024"
  - "Artificial Intelligence/Machine Learning"
  - "Distributed Computing"
  - "Heterogeneous Computing"
---

# Optimizing Distributed ML Communication with Fused Computation-Collective Operations

**中文标题：** 利用融合的计算-集合通信操作优化分布式机器学习通信

**所属 Session：** [Communication Optimization for ML](index.md) · [SC 2024](../index.md)

**作者：** Kishore Punniyamurthy, Khaled Hamidouche, Bradford M. Beckmann Accelerating Communication in Deep Learning Recommendation Model Training with Dual-Level

**来源：** SC 2024，pp. 1403–1419；[DOI](https://doi.org/10.1109/SC41406.2024.00094)

## 英文摘要

Machine learning models are distributed across multiple nodes using numerous parallelism strategies. The resulting collective communication is often on the critical path due to a lack of independent coarse-grain computation kernels available to execute. In this work, we propose fusing computation with its subsequent collective communication and leverage GPUs’ massive parallelism, along with GPU-initiated communication, to overlap communication and computation. Specifically threadblocks/workgroups (WGs) immediately communicate their results to remote GPUs after completing their computation,while other WGs within the same kernel perform computation. We developed three prototype fused operators (embedding+All-toAll, GEMV+AllReduce, and GEMM+All-to-All) to address the communication overheads in DLRM, Transformers and MoE model architectures. We expose fused kernels as new PyTorch operators, as well as extend the Triton framework to demonstrate their practicality. Our evaluations show our approach effectively overlaps communication with computations, subsequently reducing their combined execution time achieving 12% - 31% lower execution time across all three operators.

## 中文摘要

机器学习模型通过多种并行策略被分布到多个节点上。由于缺乏可执行的独立粗粒度计算内核，由此产生的集合通信往往处于关键路径上。在本工作中，我们提出将计算与其后续的集合通信融合，并利用 GPU 的大规模并行性以及 GPU 发起的通信，使通信与计算重叠。具体而言，线程块/工作组（WG）在完成计算后立即将其结果直接通信到远程 GPU，而同一内核中的其他 WG 则继续执行计算。我们开发了三个原型融合算子（embedding+All-to-All、GEMV+AllReduce 和 GEMM+All-to-All），以应对 DLRM、Transformers 和 MoE 模型架构中的通信开销。我们将融合内核作为新的 PyTorch 算子暴露出来，并扩展了 Triton 框架以展示其实用性。我们的评估表明，该方法有效地使通信与计算重叠，从而缩短了它们的合并执行时间，在所有三个算子上实现了 12% - 31% 的执行时间降低。

## 英文关键词

Collective communication, distributed ML, DLRM, GPU, MoE, Transformers

## 中文关键词

集合通信；分布式机器学习；DLRM；GPU；MoE；Transformers

[返回 Communication Optimization for ML](index.md) · [SC 2024 主页](../index.md)
