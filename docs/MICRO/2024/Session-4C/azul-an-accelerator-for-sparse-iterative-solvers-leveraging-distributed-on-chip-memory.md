---
title: "Azul: An Accelerator for Sparse Iterative Solvers Leveraging Distributed On-Chip Memory"
description: "MICRO 2024 · Session 4C · Azul：利用分布式片上内存的稀疏迭代求解器加速器"
tags:
  - "MICRO2024"
  - "Hardware Accelerators"
  - "Sparse Linear Algebra"
  - "Iterative Solvers"
---

# Azul: An Accelerator for Sparse Iterative Solvers Leveraging Distributed On-Chip Memory

**中文标题：** Azul：利用分布式片上内存的稀疏迭代求解器加速器

**所属 Session：** [Session 4C](index.md) · [MICRO 2024](../index.md)

**作者：** Axel Feldmann, Courtney Golden, Yifan Yang, Joel S. Emer, Daniel Sanchez

**来源：** MICRO 2024，pp. 643–656；[DOI](https://doi.org/10.1109/MICRO61859.2024.00054)

## 英文摘要

Solving sparse systems of linear equations is a fundamental primitive in many numeric algorithms. Iterative solvers provide an efficient way of solving large, highly sparse systems. However, iterative solvers are inefficient on existing architectures because they perform computations with (1) poor short-term reuse, which causes frequent off-chip memory traffic; and (2) challenging data dependencies, which limit parallelism. We present Azul, a hardware accelerator that achieves high arithmetic intensity by keeping data in distributed on-chip SRAM. Azul is organized as a grid of tiles, each with a small memory and a simple processing element (PE). This enables keeping solver data on-chip across iterations, achieving high reuse. We present a novel scheduling algorithm that maps data and computation across PEs to avoid communication bottlenecks while achieving high parallelism, and a specialized PE that achieves high utilization of arithmetic units. When tested on a representative set of matrices for sparse iterative solvers, Azul is gmean 217× faster than state-of-the-art GPU implementations, 159× faster than a previously proposed accelerator for sparse iterative solvers, and 90× faster than a previously proposed distributed-SRAM accelerator.

## 中文摘要

求解稀疏线性方程组是众多数值算法中的基本原语。迭代求解器为大规模、高度稀疏的系统提供了高效求解方式。然而，迭代求解器在现有架构上效率不高，原因在于其计算具有：（1）较差的短期复用性，导致频繁的片外访存；（2）棘手的数据依赖，限制了并行度。我们提出 Azul——一种通过将数据保存在分布式片上 SRAM 中来获得高算术强度的硬件加速器。Azul 组织为瓦片（tile）阵列，每个瓦片包含一小块内存与一个简单的处理单元（PE）。这使求解器数据能够跨迭代驻留片上，从而实现高复用。我们提出一种新颖的调度算法，将数据与计算映射到各 PE 上，以在避免通信瓶颈的同时获得高并行度；并提出一种专用 PE，以实现算术单元的高利用率。在面向稀疏迭代求解器的代表性矩阵集合上测试时，Azul 比最先进的 GPU 实现快 217×（几何平均），比此前提出的稀疏迭代求解器加速器快 159×，比此前提出的分布式 SRAM 加速器快 90×。

## 英文关键词

Hardware accelerators; sparse linear algebra; iterative solvers; all-SRAM architectures

## 中文关键词

硬件加速器；稀疏线性代数；迭代求解器；全 SRAM 架构

[返回 Session 4C](index.md) · [MICRO 2024 主页](../index.md)
