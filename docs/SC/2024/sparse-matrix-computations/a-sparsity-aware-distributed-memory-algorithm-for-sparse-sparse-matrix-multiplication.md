---
title: "A Sparsity-aware Distributed-memory Algorithm for Sparse-sparse Matrix Multiplication"
description: "SC 2024 · Sparse Matrix Computations · 一种稀疏感知的稀疏-稀疏矩阵乘法分布式内存算法"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Graph Algorithms"
---

# A Sparsity-aware Distributed-memory Algorithm for Sparse-sparse Matrix Multiplication

**中文标题：** 一种稀疏感知的稀疏-稀疏矩阵乘法分布式内存算法

**所属 Session：** [Sparse Matrix Computations](index.md) · [SC 2024](../index.md)

**作者：** Yuxi Hong, Aydin Buluç

**来源：** SC 2024，pp. 747–760；[DOI](https://doi.org/10.1109/SC41406.2024.00053)

## 英文摘要

Multiplying two sparse matrices (SpGEMM) is a common computational primitive used in many areas including graph algorithms, bioinformatics, algebraic multigrid solvers, and randomized sketching. Distributed-memory parallel algorithms for SpGEMM have mainly focused on sparsity-oblivious approaches that use 2D and 3D partitioning. Sparsity-aware 1D algorithms can theoretically reduce communication by not fetching nonzeros of the sparse matrices that do not participate in the multiplication. Here, we present a distributed-memory 1D SpGEMM algorithm and implementation. It uses MPI RDMA operations to mitigate the cost of packing/unpacking submatrices for communication, and it uses a block fetching strategy to avoid excessive fine-grained messaging. Our results show that our 1D implementation outperforms state-of-the-art 2D and 3D implementations within CombBLAS for many configurations, inputs, and use cases, while remaining conceptually simpler.

## 中文摘要

两个稀疏矩阵相乘（SpGEMM）是一种常见的计算原语，广泛用于图算法、生物信息学、代数多重网格求解器和随机草图等领域。SpGEMM 的分布式内存并行算法主要集中于使用 2D 和 3D 划分的稀疏无关方法。稀疏感知的 1D 算法理论上可以通过不获取不参与乘法的稀疏矩阵非零元来减少通信。本文提出一种分布式内存 1D SpGEMM 算法及其实现。它使用 MPI RDMA 操作来降低为通信而打包/解包子矩阵的开销，并采用块获取策略以避免过度的细粒度消息传递。我们的结果表明，在许多配置、输入和用例下，我们的 1D 实现优于 CombBLAS 中最先进的 2D 和 3D 实现，同时在概念上更为简单。

## 英文关键词

parallel computing, numerical linear algebra, sparse matrix-matrix multiplication, SpGEMM, RDMA, 1D algorithm, sparsity-aware 1D SpGEMM algorithm, 1D SpGEMM algorithm

## 中文关键词

并行计算；数值线性代数；稀疏矩阵-矩阵乘法；SpGEMM；RDMA；1D 算法；稀疏感知 1D SpGEMM 算法；1D SpGEMM 算法

[返回 Sparse Matrix Computations](index.md) · [SC 2024 主页](../index.md)
