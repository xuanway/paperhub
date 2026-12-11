---
title: "NeuraChip: Accelerating GNN Computations with a Hash-based Decoupled Spatial Accelerator"
description: "ISCA 2024 · Session 8A · NeuraChip：用基于哈希的解耦空间加速器加速 GNN 计算"
tags:
  - "ISCA2024"
  - "Graph Neural Networks (GNN)"
  - "Decoupled Computations"
  - "Spatial Accelerators"
---

# NeuraChip: Accelerating GNN Computations with a Hash-based Decoupled Spatial Accelerator

**中文标题：** NeuraChip：用基于哈希的解耦空间加速器加速 GNN 计算

**所属 Session：** [Session 8A](index.md) · [ISCA 2024](../index.md)

**作者：** Kaustubh Shivdikar, Nicolas Bohm Agostini, Malith Jayaweera, Gilbert Jonatan, Jose L. Abellan, Ajay Joshi, John Kim, David Kaeli

**来源：** ISCA 2024，pp. 946–960；[DOI](https://doi.org/10.1109/ISCA59077.2024.00073)

## 英文摘要

Graph Neural Networks (GNNs) are emerging as a formidable tool for processing non-euclidean data across various domains, ranging from social network analysis to bioinformatics. Despite their effectiveness, their adoption has not been pervasive because of scalability challenges associated with large-scale graph datasets, particularly when leveraging message passing. They exhibit irregular sparsity patterns, resulting in unbalanced compute resource utilization. Prior accelerators investigating Gustavson's technique adopted look-ahead buffers for prefetching data, aiming to prevent compute stalls. However, these solutions lead to inefficient use of the on-chip memory, leading to redundant data residing in cache. To tackle these challenges, we introduce NeuraChip, a novel GNN spatial accelerator based on Gustavson's algorithm. NeuraChip decouples the multiplication and addition computations in sparse matrix multiplication. This separation allows for independent exploitation of their unique data dependencies, facilitating efficient resource allocation. We introduce a rolling eviction strategy to mitigate data idling in on-chip memory as well as address the prevalent issue of memory bloat in sparse graph computations. Furthermore, the compute resource load balancing is achieved through a dynamic reseeding hash-based mapping, ensuring uniform utilization of computing resources agnostic of sparsity patterns. Finally, we present NeuraSim, an open-source, cycle-accurate, multi-threaded, modular simulator for comprehensive performance analysis. Overall, NeuraChip presents a significant improvement, yielding an average speed-up of 22.1× over Intel's MKL, 17.1× over NVIDIA's cuSPARSE, 16.7× over AMD's hipSPARSE, and 1.5× over prior state-of-the-art SpGEMM accelerator and 1.3× over GNN accelerator. The source code for our open-sourced simulator and performance visualizer is publicly accessible on GitHub1.

## 中文摘要

图神经网络（graph neural network，GNN）正逐渐成为处理非欧几里得数据（non-euclidean data）的一件强大工具，其应用遍及从社交网络分析（social network analysis）到生物信息学（bioinformatics）的各个领域。尽管图神经网络行之有效，但由于与大规模图数据集相关的可扩展性（scalability）挑战，其应用尚未普及开来，尤其是在借助消息传递（message passing）机制时更是如此。这类计算呈现出不规则的稀疏模式（irregular sparsity pattern），从而导致计算资源的利用率不均衡。此前研究 Gustavson 技术的加速器采用了前瞻缓冲（look-ahead buffer）来预取（prefetch）数据，旨在避免计算停顿（compute stall）。然而，这些方案导致片上存储器（on-chip memory）的使用效率低下，使冗余数据滞留在缓存之中。为应对这些挑战，我们提出 NeuraChip，这是一种基于 Gustavson 算法的新型图神经网络空间加速器（spatial accelerator）。NeuraChip 将稀疏矩阵乘法（sparse matrix multiplication）中的乘法计算与加法计算解耦（decouple）开来。这种分离使得可以独立地利用两者各自特有的数据依赖（data dependency）关系，从而实现高效的资源分配。我们引入了一种滚动驱逐（rolling eviction）策略，以缓解片上存储器中的数据闲置（data idling），并解决稀疏图计算中普遍存在的内存膨胀（memory bloat）问题。此外，计算资源的负载均衡（load balancing）是通过一种动态重播种（dynamic reseeding）的基于哈希的映射（hash-based mapping）来实现的，从而确保与稀疏模式无关（agnostic of sparsity pattern）的计算资源均衡利用。最后，我们提出 NeuraSim，这是一个开源、周期精确（cycle-accurate）、多线程、模块化的仿真器（simulator），用于全面的性能分析。总体而言，NeuraChip 带来了显著的提升，其平均加速比为：相对 Intel 的 MKL 达到 22.1×，相对 NVIDIA 的 cuSPARSE 达到 17.1×，相对 AMD 的 hipSPARSE 达到 16.7×，相对先前最先进的 SpGEMM 加速器达到 1.5×，以及相对图神经网络加速器达到 1.3×。我们开源的仿真器与性能可视化工具（performance visualizer）的源代码已在 GitHub1 上公开可获取。

## 英文关键词

Graph Neural Networks (GNN); Decoupled Computations; Spatial Accelerators; Sparse Matrix Multiplication (SpGEMM); On-chip Memory; Hardware-software co-design

## 中文关键词

图神经网络（GNN）；解耦计算；空间加速器；稀疏矩阵乘法（SpGEMM）；片上存储器；软硬件协同设计

[返回 Session 8A](index.md) · [ISCA 2024 主页](../index.md)
