---
title: "Distributed-Memory Parallel Algorithms for Sparse Matrix and Sparse Tall-and-Skinny Matrix Multiplication"
description: "SC 2024 · Sparse Matrix Computations · 面向稀疏矩阵与稀疏高瘦矩阵乘法的分布式内存并行算法"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Graph Algorithms"
---

# Distributed-Memory Parallel Algorithms for Sparse Matrix and Sparse Tall-and-Skinny Matrix Multiplication

**中文标题：** 面向稀疏矩阵与稀疏高瘦矩阵乘法的分布式内存并行算法

**所属 Session：** [Sparse Matrix Computations](index.md) · [SC 2024](../index.md)

**作者：** Isuru Ranawaka, M. Taufique Hussain, Charles Block, Gerasimos Gerogiannis, Josep Torrellas, Ariful Azad

**来源：** SC 2024，pp. 730–746；[DOI](https://doi.org/10.1109/SC41406.2024.00052)

## 英文摘要

We consider a sparse matrix-matrix multiplication (SpGEMM) setting where one matrix is square and the other is tall and skinny. This special variant, TS-SpGEMM, has important applications in multi-source breadth-first search, influence maximization, sparse graph embedding, and algebraic multigrid solvers. Unfortunately, popular distributed algorithms like sparse SUMMA deliver suboptimal performance for TS-SpGEMM. To address this limitation, we develop a novel distributed-memory algorithm tailored for TS-SpGEMM. Our approach employs customized 1D partitioning for all matrices involved and leverages sparsity-aware tiling for efficient data transfers. In addition, it minimizes communication overhead by incorporating both local and remote computations. On average, our TS-SpGEMM algorithm attains 5× performance gains over 2D and 3D SUMMA. Furthermore, we use our algorithm to implement multi-source breadth-first search and sparse graph embedding algorithms and demonstrate their scalability up to 512 Nodes (or 65,536 cores) on NERSC Perlmutter.

## 中文摘要

我们考虑一种稀疏矩阵-矩阵乘法（SpGEMM）场景，其中一个矩阵为方阵，另一个为高瘦矩阵。这一特殊变体 TS-SpGEMM 在多源广度优先搜索、影响力最大化、稀疏图嵌入以及代数多重网格求解器中具有重要应用。遗憾的是，稀疏 SUMMA 等流行分布式算法在 TS-SpGEMM 上性能欠佳。为解决这一局限，我们开发了一种专为 TS-SpGEMM 设计的新型分布式内存算法。我们的方法对所有涉及的矩阵采用定制的 1D 划分，并利用稀疏感知分块实现高效的数据传输。此外，它同时结合本地计算与远程计算，从而最小化通信开销。平均而言，我们的 TS-SpGEMM 算法相较 2D 和 3D SUMMA 取得 5× 的性能提升。此外，我们使用该算法实现了多源广度优先搜索与稀疏图嵌入算法，并在 NERSC Perlmutter 上展示了其可扩展至 512 个节点（即 65,536 个核心）的能力。

## 中文关键词

稀疏矩阵乘法；分布式内存算法；多源广度优先搜索；稀疏图嵌入；代数多重网格

[返回 Sparse Matrix Computations](index.md) · [SC 2024 主页](../index.md)
