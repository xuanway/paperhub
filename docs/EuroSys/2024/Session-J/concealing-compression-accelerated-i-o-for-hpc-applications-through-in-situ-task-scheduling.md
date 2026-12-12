---
title: "Concealing Compression-accelerated I/O for HPC Applications through In Situ Task Scheduling"
description: "EuroSys 2024 · Session J · 通过原位任务调度为 HPC 应用隐藏压缩加速的 I/O"
tags:
  - "EuroSys2024"
  - "HPC"
  - "parallel I/O"
  - "data compression"
---

# Concealing Compression-accelerated I/O for HPC Applications through In Situ Task Scheduling

**中文标题：** 通过原位任务调度为 HPC 应用隐藏压缩加速的 I/O

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Sian Jin（Temple University）；Sheng Di（Argonne National Laboratory）；Frédéric Vivien（INRIA, France）；Daoce Wang（Indiana University）；Yves Robert（Ecole Normale Supérieure de Lyon, France）；Dingwen Tao（Indiana University）；Franck Cappello（Argonne National Laboratory）

**来源：** EuroSys 2024，pp. 981–998；[DOI](https://doi.org/10.1145/3627703.3629573)

## 英文摘要

Lossy compression and asynchronous I/O are two of the most effective solutions for reducing storage overhead and enhancing I/O performance in large-scale high-performance computing (HPC) applications. However, current approaches have limitations that prevent them from fully leveraging lossy compression, and they may also result in task collisions, which restrict the overall performance of HPC applications. To address these issues, we propose an optimization approach for the task scheduling problem that encompasses computation, compression, and I/O. Our algorithm adaptively selects the optimal compression and I/O queue to minimize the performance degradation of the computation. We also introduce an intra-node I/O workload balancing mechanism that evenly distributes the workload across different processes. Additionally, we design a framework that incorporates fine-grained compression, a compressed data buffer, and a shared Huffman tree to fully benefit from our proposed task scheduling. Experimental results with up to 16 nodes and 64 GPUs from ORNL Summit, as well as real-world HPC applications, demonstrate that our solution reduces I/Ooverhead by up to 3.8× and 2.6× compared to non-compression and asynchronous I/O solutions, respectively.

## 中文摘要

有损压缩和异步 I/O 是降低大规模高性能计算（HPC）应用的存储开销、提升 I/O 性能的两项最有效的解决方案。然而，当前的方法存在局限，使其无法充分利用有损压缩，并且还可能造成任务冲突，从而限制 HPC 应用的整体性能。为解决这些问题，我们针对涵盖计算、压缩和 I/O 的任务调度问题提出了一种优化方法。我们的算法自适应地选择最优的压缩队列和 I/O 队列，以最小化计算的性能退化。我们还引入了一种节点内的 I/O 工作负载均衡机制，将工作负载均匀地分配到不同进程上。此外，我们设计了一个集成细粒度压缩、压缩数据缓冲区和共享 Huffman 树的框架，以充分受益于我们提出的任务调度。在来自 ORNL Summit 的多达 16 个节点和 64 个 GPU 以及真实 HPC 应用上的实验结果表明，与无压缩方案和异步 I/O 方案相比，我们的解决方案分别将 I/O 开销最多降低了 3.8× 和 2.6×。

## 英文关键词

HPC; parallel I/O; data compression; task scheduling; performance

## 中文关键词

高性能计算；并行 I/O；数据压缩；任务调度；性能

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
