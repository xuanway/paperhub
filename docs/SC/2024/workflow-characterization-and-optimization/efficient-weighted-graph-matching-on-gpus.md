---
title: "Efficient Weighted Graph Matching on GPUs"
description: "SC 2024 · Workflow Characterization and Optimization · 在 GPU 上实现高效的加权图匹配"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Data Movement and Memory"
---

# Efficient Weighted Graph Matching on GPUs

**中文标题：** 在 GPU 上实现高效的加权图匹配

**所属 Session：** [Workflow Characterization and Optimization](index.md) · [SC 2024](../index.md)

**作者：** Michael Mandulak, Sayan Ghosh, S. M. Ferdous, Mahantesh Halappanvar, George Slota

**来源：** SC 2024，pp. 248–263；[DOI](https://doi.org/10.1109/SC41406.2024.00024)

## 英文摘要

Weighted matching identifies a maximal subset of edges in a graph such that these edges do not share any vertices in common with each other. As a prototypical graph problem, matching has numerous applications in science and engineering, such as linear algebra, multi-level graph algorithms, computer vision and machine learning. There is a critical need for efficient matching algorithms. However, there are challenges in developing efficient, parallel graph matching methods on contemporary GPGPU systems, due to common complexities in general graph processing, such as irregular memory access patterns and load imbalances. Furthermore, increasingly massive graph sizes and resultant intermediate data commonly exceeds available GPU memory. Although dense-GPU systems are mainstream and offer accelerated on-node interconnection to enhance data access bandwidth, data dependencies and device synchronization costs in multi-GPU enabled massive-graph processing create challenges to sustainable scalability. Considering these challenges, we present efficient approximation algorithms for locally dominant matching, and we demonstrate scalability via batching and distributing graph data across multiple NVIDIA A100/V100 GPUs of NVIDIA DGX dense-GPU platforms. Our locally dominant (pointer-based) matching method exhibits 2-45× performance improvements compared to state-of-the-art single-GPU and multithreaded CPU matching implementations on a variety of real-world and synthetic graphs. We show competitive quality comparisons and detailed analysis of GPU-data distribution considerations for practical and efficient weighted graph matching on GPUs.

## 中文摘要

加权匹配旨在找出图中一个极大的边子集，使得这些边彼此之间不共享任何公共顶点。作为一类典型的图问题，匹配在科学与工程中有着众多应用，例如线性代数、多级图算法、计算机视觉与机器学习。人们迫切需要高效的匹配算法。然而，在当代 GPGPU 系统上开发高效的并行图匹配方法面临诸多挑战，原因在于一般图处理中的常见复杂性，例如不规则的内存访问模式和负载不均衡。此外，日益庞大的图规模及其产生的中间数据通常超出可用的 GPU 内存。尽管密集 GPU 系统是主流方案，并提供加速的节点内互联以提升数据访问带宽，但在支持多 GPU 的大规模图处理中，数据依赖与设备同步开销给可持续的可扩展性带来了挑战。针对这些挑战，我们提出了用于局部支配匹配（locally dominant matching）的高效近似算法，并通过将图数据分批并分布到 NVIDIA DGX 密集 GPU 平台上的多块 NVIDIA A100/V100 GPU 上，展示了可扩展性。在各种真实与合成图上，我们基于指针的局部支配匹配方法相较最先进的单 GPU 与多线程 CPU 匹配实现，性能提升达 2-45×。我们展示了具有竞争力的质量对比，并对在 GPU 上实现实用且高效的加权图匹配时 GPU 数据分布的考量因素进行了详细分析。

## 英文关键词

Graph Analytics, Maximal Weighted Matching, GPGPU, CUDA

## 中文关键词

图分析；最大加权匹配；GPGPU；CUDA

[返回 Workflow Characterization and Optimization](index.md) · [SC 2024 主页](../index.md)
