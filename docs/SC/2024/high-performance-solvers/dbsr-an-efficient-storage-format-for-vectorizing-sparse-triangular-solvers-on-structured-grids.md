---
title: "DBSR: An Efficient Storage Format for Vectorizing Sparse Triangular Solvers on Structured Grids"
description: "SC 2024 · High-Performance Solvers · DBSR：一种在结构网格上向量化稀疏三角求解器的高效存储格式"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Linear Algebra"
---

# DBSR: An Efficient Storage Format for Vectorizing Sparse Triangular Solvers on Structured Grids

**中文标题：** DBSR：一种在结构网格上向量化稀疏三角求解器的高效存储格式

**所属 Session：** [High-Performance Solvers](index.md) · [SC 2024](../index.md)

**作者：** Xiaojian Yang, Shengguo Li, Fan Yuan, Dezun Dong

**来源：** SC 2024，pp. 932–945；[DOI](https://doi.org/10.1109/SC41406.2024.00065)

## 英文摘要

The Sparse Triangular Solver (SPTRSV) plays a critical role in solving structured grid problems. Yet, the commonly used sparse matrix storage formats for structured grid methods do not efficiently support SPTRSV in utilizing the instruction parallelism offered by modern multi-core CPUs. We introduce DBSR, a new sparse storage format to enable SPTRSV to take advantage of the SIMD instructions. DBSR promotes contiguous memory access and vectorized computation, while also optimizing memory usage. We evaluate DBSR by applying it within multigrid algorithms and the zero fill-in incomplete LU preconditioner. Our evaluation, conducted on four architectures – three ARMv8 systems and one x86 system – demonstrates that DBSR consistently outperforms mainstreamed storage formats across evaluation workloads and platforms.

## 中文摘要

稀疏三角求解器（SPTRSV）在求解结构网格问题中起着关键作用。然而，结构网格方法常用的稀疏矩阵存储格式无法有效支持 SPTRSV 利用现代多核 CPU 所提供的指令级并行性。我们提出 DBSR，一种新的稀疏存储格式，使 SPTRSV 能够利用 SIMD 指令。DBSR 促进连续的内存访问和向量化计算，同时也优化了内存使用。我们通过在多重网格算法和零填充不完全 LU 预处理中应用 DBSR 来对其进行评估。在四种架构（三套 ARMv8 系统和一套 x86 系统）上进行的评估表明，DBSR 在所有评估工作负载和平台上都持续优于主流存储格式。

## 英文关键词

Structured grids, Sparse triangular solver, Vectorization

## 中文关键词

结构网格；稀疏三角求解器；向量化

[返回 High-Performance Solvers](index.md) · [SC 2024 主页](../index.md)
