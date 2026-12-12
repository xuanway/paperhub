---
title: "JUNO: Optimizing High-Dimensional Approximate Nearest Neighbour Search with Sparsity-Aware Algorithm and Ray-Tracing Core Mapping"
description: "ASPLOS 2024 · Session 9A · JUNO：面向高维近似最近邻搜索的稀疏感知算法与光线追踪核心映射优化"
tags:
  - "ASPLOS2024"
  - "Approximate kNN"
  - "Ray Tracing"
  - "OptiX"
---

# JUNO: Optimizing High-Dimensional Approximate Nearest Neighbour Search with Sparsity-Aware Algorithm and Ray-Tracing Core Mapping

**中文标题：** JUNO：面向高维近似最近邻搜索的稀疏感知算法与光线追踪核心映射优化

**所属 Session：** [Session 9A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zihan Liu, Wentao Ni, Jingwen Leng, Yu Feng, Cong Guo, Quan Chen, Chao Li, Minyi Guo, Yuhao Zhu

**来源：** ASPLOS 2024 第 2 卷，pp. 549–565；[DOI](https://doi.org/10.1145/3620665.3640360)

## 英文摘要

Approximate nearest neighbor (ANN) search is a widely applied technique in modern intelligent applications, such as recommendation systems and vector databases. Therefore, efficient and high-throughput execution of ANN search has become increasingly important. In this paper, we first characterize the state-of-the-art product quantization-based method of ANN search and identify a significant source of inefficiency in the form of unnecessary pairwise distance calculations and accumulations. To improve efficiency, we propose Juno, an end-to-end ANN search system that adopts a carefully designed sparsity- and locality-aware search algorithm. We also present an efficient hardware mapping that utilizes ray tracing cores in modern GPUs with pipelined execution on tensor cores to execute our sparsity-aware ANN search algorithm. Our evaluations on four datasets from 1 to 100 million search points demonstrate 2.2×-8.5× improvements in search throughput. Moreover, our algorithmic enhancements alone achieve a maximal 2.6× improvement on the hardware without the acceleration of the RT core.

## 中文摘要

近似最近邻（ANN）搜索是现代智能应用（如推荐系统和向量数据库）中广泛采用的技术。因此，高效高吞吐地执行 ANN 搜索已变得日益重要。在本文中，我们首先刻画了最先进的基于乘积量化的 ANN 搜索方法，并识别出其低效的一个重要来源，即不必要的成对距离计算与累加。为提高效率，我们提出 Juno，一个端到端 ANN 搜索系统，采用精心设计的稀疏与局部性感知搜索算法。我们还提出一种高效的硬件映射，利用现代 GPU 中的光线追踪核心，并在张量核心上进行流水线执行，以执行我们的稀疏感知 ANN 搜索算法。我们在从 1 到 1 亿（100 million）个搜索点的四个数据集上的评估表明，搜索吞吐提升 2.2×-8.5×。此外，仅我们的算法增强在未使用 RT 核心加速的硬件上即实现了最高 2.6× 的提升。

## 英文关键词

Approximate kNN ; Ray Tracing ; OptiX

## 中文关键词

近似 kNN；光线追踪；OptiX

[返回 Session 9A](index.md) · [ASPLOS 2024 主页](../index.md)