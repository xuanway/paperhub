---
title: "SpaHet: A Software/Hardware Co-design for Accelerating Heterogeneous-Sparsity based Sparse Matrix Multiplication"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · SpaHet：面向异构稀疏性稀疏矩阵乘法加速的软硬件协同设计"
tags:
  - "DAC2024"
  - "sparse matrix multiplication"
  - "heterogeneous sparsity"
  - "software/hardware co-design"
---

# SpaHet: A Software/Hardware Co-design for Accelerating Heterogeneous-Sparsity based Sparse Matrix Multiplication

**中文标题：** SpaHet：面向异构稀疏性稀疏矩阵乘法加速的软硬件协同设计

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Hai Jin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a202；[DOI](https://doi.org/10.1145/3649329.3655944)

## 英文摘要

Sparse general matrix-matrix multiplication is widely used in data mining applications. Its irregular memory access patterns limit the performance of general-purpose processors, thus motivating many FPGA-based hardware innovations in recent years. Nevertheless, existing accelerators fail to efficiently support heterogeneous input matrix sparsity, which is universal in various real-world applications. With in-depth experimental analysis, we observe that their performance is bottlenecked by their fixed tiling mechanisms, which only alleviate the irregularity of one input matrix. Based on the observation, we propose SpaHet, a software/hardware co-design to accelerate heterogeneous-sparsity based sparse matrix multiplication. SpaHet adopts a dual-adaptive sliding window mechanism to cover the reuse characteristics of both input matrices simultaneously. With a specialized exploration algorithm, the window-based mechanism can automatically find the optimal tiling strategy instead of applying a fixed one based on empirical experience. A sparsity-aware merge tree is also proposed to maximize the output matrix reuse via accumulating intermediate results thoroughly. Our results on a Xilinx Alveo U280 accelerator card show that SpaHet outperforms state-of-the-art CPU-, GPU- and FPGA-based solutions by 7.71×, 1.1×, and 2.74× in performance, respectively.

## 中文摘要

稀疏通用矩阵乘法（SpGEMM）广泛应用于数据挖掘应用中。其不规则的内存访问模式限制了通用处理器的性能，因而近年来催生了许多基于 FPGA 的硬件创新。然而，现有加速器无法高效支持异构的输入矩阵稀疏性，而这种异构稀疏性在各种实际应用中都普遍存在。通过深入的实验分析，我们观察到它们的性能受限于其固定的分块（tiling）机制，该机制只能缓解其中一个输入矩阵的不规则性。基于这一观察，我们提出了 SpaHet，一种面向异构稀疏性稀疏矩阵乘法的软硬件协同设计。SpaHet 采用双自适应滑动窗口机制，能够同时覆盖两个输入矩阵的复用特性。借助专门的探索算法，该基于窗口的机制可以自动找到最优的分块策略，而不是依据经验采用固定的策略。我们还提出了一种稀疏性感知的归并树（merge tree），通过彻底累积中间结果来最大化输出矩阵的复用。我们在 Xilinx Alveo U280 加速卡上的结果表明，SpaHet 的性能分别比当前最先进的 CPU、GPU 和 FPGA 方案高出 7.71×、1.1× 和 2.74×。

## 英文关键词

sparse matrix multiplication ; heterogeneous sparsity ; software/hardware co-design ; dual-adaptive sliding window ; FPGA accelerator

## 中文关键词

稀疏矩阵乘法；异构稀疏性；软硬件协同设计；双自适应滑动窗口；FPGA 加速器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
