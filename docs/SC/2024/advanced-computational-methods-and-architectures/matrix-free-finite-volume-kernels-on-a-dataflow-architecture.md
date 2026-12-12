---
title: "Matrix-Free Finite-Volume Kernels on a Dataflow Architecture"
description: "SC 2024 · Advanced Computational Methods and Architectures · 数据流架构上的无矩阵有限体积内核"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Graph Algorithms"
---

# Matrix-Free Finite-Volume Kernels on a Dataflow Architecture

**中文标题：** 数据流架构上的无矩阵有限体积内核

**所属 Session：** [Advanced Computational Methods and Architectures](index.md) · [SC 2024](../index.md)

**作者：** Ryuichi Sai, François P. Hamon, John Mellor-Crummey, Mauricio Araya-Polo

**来源：** SC 2024，pp. 407–417；[DOI](https://doi.org/10.1109/SC41406.2024.00034)

## 英文摘要

Fast and accurate numerical simulations are crucial for designing large-scale geological carbon storage projects ensuring safe long-term CO2 containment as a climate change mitigation strategy. These simulations involve solving numerous large and complex linear systems arising from the implicit Finite Volume (FV) discretization of PDEs governing subsurface fluid flow. Compounded with highly detailed geomodels, solving linear systems is computationally and memory expensive, and accounts for the majority of the simulation time. Modern memory hierarchies are insufficient to meet the latency and bandwidth needs of large-scale numerical simulations. Therefore, exploring algorithms that can leverage alternative and balanced paradigms such as dataflow and in-memory computing is crucial. This work introduces a matrix-free algorithm to solve FV-based linear systems using a dataflow architecture to significantly minimize memory latency and bandwidth bottlenecks. Our implementation achieves two orders of magnitude speedup compared to a GPGPU-based reference implementation, and up to 1.2 PFlops on a single dataflow device.

## 中文摘要

快速而准确的数值模拟对于设计大规模地质碳封存项目至关重要，以确保 CO2 作为气候变化缓解策略能够长期安全封存。这些模拟涉及求解大量大型复杂线性系统，这些系统源于对控制地下流体流动的 PDE 进行隐式有限体积（FV）离散化。加之高度精细的地质模型，求解线性系统在计算和内存上开销巨大，并占据了模拟时间的大部分。现代内存层次结构不足以满足大规模数值模拟的延迟和带宽需求。因此，探索能够利用数据流和存内计算等替代且均衡范式的算法至关重要。本工作提出一种无矩阵算法，使用数据流架构求解基于 FV 的线性系统，以显著最小化内存延迟和带宽瓶颈。与基于 GPGPU 的参考实现相比，我们的实现取得了两个数量级的加速，并在单个数据流设备上达到最高 1.2 PFlops。

## 英文关键词

finite-volume, matrix-free linear solver, high-performance computing, energy, dataflow architecture, wafer-scale engine, distributed memory

## 中文关键词

有限体积；无矩阵线性求解器；高性能计算；能耗；数据流架构；晶圆级引擎；分布式内存

[返回 Advanced Computational Methods and Architectures](index.md) · [SC 2024 主页](../index.md)
