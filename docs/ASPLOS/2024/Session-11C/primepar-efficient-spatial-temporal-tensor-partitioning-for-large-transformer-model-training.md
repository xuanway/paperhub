---
title: "PrimePar: Efficient Spatial-temporal Tensor Partitioning for Large Transformer Model Training"
description: "ASPLOS 2024 · Session 11C · PrimePar：面向大型 Transformer 模型训练的高效时空张量划分"
tags:
  - "ASPLOS2024"
  - "tensor partitioning"
  - "spatial-temporal"
  - "collective communication"
---

# PrimePar: Efficient Spatial-temporal Tensor Partitioning for Large Transformer Model Training

**中文标题：** PrimePar：面向大型 Transformer 模型训练的高效时空张量划分

**所属 Session：** [Session 11C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Haoran Wang, Lei Wang, Haobo Xu, Ying Wang, Yuming Li, Yinhe Han

**来源：** ASPLOS 2024 第 3 卷，pp. 801–817；[DOI](https://doi.org/10.1145/3620666.3651357)

## 英文摘要

With the rapid up-scaling of transformer-based large language models (LLM), training these models is becoming increasingly demanding on novel parallel training techniques. Tensor partitioning is an extensively researched parallel technique, encompassing data and model parallelism, and has a significant influence on LLM training performance. However, existing state-of-the-art parallel training systems are based on incomplete tensor partitioning space, where the distribution of partitioned sub-operators is limited to the spatial dimension. We discover that introducing the temporal dimension into tensor partitioning of LLM training instance provides extra opportunities to avoid collective communication across devices, saving memory space and also overlapping device-to-device communication with computation. In this paper, we propose a new tensor partition primitive that distributes sub-operators along both the spatial and temporal dimensions to further explore communication and memory overhead reduction over current solutions. This new primitive creates a broader parallelization space and leads to parallel solutions that achieve better training throughput with lower peak memory occupancy compared to state-of-the-art techniques. To efficiently deploy optimized parallel transformer model training to multiple devices, we further present an optimization algorithm that can find optimal parallel solutions from our spatial-temporal tensor partition space with acceptable search time. Our evaluation shows that our optimized tensor partitioning achieves up to 1.68 × training throughput with 69% peak memory occupancy compared to state-of-the-art distributed training systems when training LLMs. Upon scaling to 32 GPUs, the geo-mean speedup across benchmarks is 1.30 ×. When applied in 3D parallelism, up to 1.46 × training throughput can be achieved.

## 中文摘要

随着基于 Transformer 的大型语言模型（LLM）规模的快速扩大，训练这些模型对新型并行训练技术的要求越来越高。张量划分是一种被广泛研究的并行技术，涵盖数据并行与模型并行，对 LLM 训练性能有显著影响。然而，现有最先进的并行训练系统基于不完整的张量划分空间，其中被划分的子算子的分布仅限于空间维度。我们发现，在 LLM 训练实例的张量划分中引入时间维度，为跨设备避免集合通信、节省内存空间以及将设备间通信与计算重叠提供了额外机会。本文提出一种新的张量划分原语，它沿空间与时间两个维度分布子算子，以在现有方案基础上进一步探索通信与内存开销的降低。这一新原语创造了更广阔的并行化空间，并带来相比最先进技术具有更高训练吞吐、更低峰值内存占用的并行方案。为了将优化后的并行 Transformer 模型训练高效部署到多台设备，我们进一步提出一种优化算法，可在可接受的搜索时间内从我们的时空张量划分空间中寻找最优并行方案。我们的评估表明，在训练 LLM 时，与最先进的分布式训练系统相比，我们优化的张量划分实现了高达 1.68× 的训练吞吐，峰值内存占用为 69%。当扩展到 32 块 GPU 时，各基准测试的几何平均加速比为 1.30×。当应用于 3D 并行时，可实现高达 1.46× 的训练吞吐。

## 英文关键词

tensor partitioning ; spatial-temporal ; collective communication ; LLM training ; memory occupancy

## 中文关键词

张量划分；时空维度；集合通信；LLM 训练；内存占用

[返回 Session 11C](index.md) · [ASPLOS 2024 主页](../index.md)