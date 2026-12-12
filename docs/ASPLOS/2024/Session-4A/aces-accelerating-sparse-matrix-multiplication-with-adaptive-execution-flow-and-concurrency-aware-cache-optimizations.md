---
title: "ACES: Accelerating Sparse Matrix Multiplication with Adaptive Execution Flow and Concurrency-Aware Cache Optimizations"
description: "ASPLOS 2024 · Session 4A · ACES：以自适应执行流与并发感知缓存优化加速稀疏矩阵乘法"
tags:
  - "ASPLOS2024"
  - "sparse matrix-matrix multiplication"
  - "accelerator"
  - "adaptive execution flow"
---

# ACES: Accelerating Sparse Matrix Multiplication with Adaptive Execution Flow and Concurrency-Aware Cache Optimizations

**中文标题：** ACES：以自适应执行流与并发感知缓存优化加速稀疏矩阵乘法

**所属 Session：** [Session 4A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Xiaoyang Lu, Boyu Long, Xiaoming Chen, Yinhe Han, Xian-He Sun

**来源：** ASPLOS 2024 第 3 卷，pp. 71–85；[DOI](https://doi.org/10.1145/3620666.3651381)

## 英文摘要

Sparse matrix-matrix multiplication (SpMM) is a critical computational kernel in numerous scientific and machine learning applications. SpMM involves massive irregular memory accesses and poses great challenges to conventional cache-based computer architectures. Recently dedicated SpMM accelerators have been proposed to enhance SpMM performance. However, current SpMM accelerators still face challenges in adapting to varied sparse patterns, fully exploiting inherent parallelism, and optimizing cache performance. To address these issues, we introduce ACES, a novel SpMM accelerator in this study. First, ACES features an adaptive execution flow that dynamically adjusts to diverse sparse patterns. The adaptive execution flow balances parallel computing efficiency and data reuse. Second, ACES incorporates locality-concurrency co-optimizations within the global cache. ACES utilizes a concurrency-aware cache management policy, which considers data locality and concurrency for optimal replacement decisions. Additionally, the integration of a non-blocking buffer with the global cache enhances concurrency and reduces computational stalls. Third, the hardware architecture of ACES is designed to integrate all innovations. The architecture ensures efficient support across the adaptive execution flow, advanced cache optimizations, and fine-grained parallel processing. Our performance evaluation demonstrates that ACES significantly outperforms existing solutions, providing a 2.1× speedup and marking a substantial advancement in SpMM acceleration.

## 中文摘要

稀疏矩阵-矩阵乘法（SpMM）是众多科学与机器学习应用中的关键计算内核。SpMM 涉及大量不规则内存访问，对传统的基于缓存的计算机体系结构构成巨大挑战。近来已有专用 SpMM 加速器被提出以提升 SpMM 性能。然而，当前的 SpMM 加速器在适应不同稀疏模式、充分利用内在并行性以及优化缓存性能方面仍面临挑战。为解决这些问题，我们在本研究中提出 ACES，一个新颖的 SpMM 加速器。首先，ACES 具有自适应执行流，能够动态适应多样的稀疏模式。该自适应执行流在并行计算效率与数据复用之间取得平衡。其次，ACES 在全局缓存中融入了局部性与并发的协同优化。ACES 采用并发感知的缓存管理策略，在做出最优替换决策时同时考虑数据局部性与并发性。此外，将非阻塞缓冲区与全局缓存集成增强了并发性并减少了计算停顿。第三，ACES 的硬件架构被设计为整合所有创新。该架构确保对自适应执行流、先进缓存优化与细粒度并行处理的高效支持。我们的性能评估表明，ACES 显著优于现有方案，提供 2.1× 加速，标志着 SpMM 加速的重大进展。

## 英文关键词

sparse matrix-matrix multiplication ; accelerator ; adaptive execution flow ; cache replacement ; concurrency

## 中文关键词

稀疏矩阵-矩阵乘法；加速器；自适应执行流；缓存替换；并发

[返回 Session 4A](index.md) · [ASPLOS 2024 主页](../index.md)