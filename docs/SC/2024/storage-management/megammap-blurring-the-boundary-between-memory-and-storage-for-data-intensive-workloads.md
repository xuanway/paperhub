---
title: "MegaMmap: Blurring the Boundary Between Memory and Storage for Data-Intensive Workloads"
description: "SC 2024 · Storage Management · MegaMmap：为数据密集型负载模糊内存与存储的边界"
tags:
  - "SC2024"
  - "I/O, Storage, Archive"
---

# MegaMmap: Blurring the Boundary Between Memory and Storage for Data-Intensive Workloads

**中文标题：** MegaMmap：为数据密集型负载模糊内存与存储的边界

**所属 Session：** [Storage Management](index.md) · [SC 2024](../index.md)

**作者：** Luke Logan, Anthony Kougkas, Xian-He Sun Author Index

**来源：** SC 2024，pp. 1725–1742；[DOI](https://doi.org/10.1109/SC41406.2024.00114)

## 英文摘要

Large-scale data analytics, scientific simulation, and deep learning codes in HPC perform massive computations on data greatly exceeding the bounds of main memory. These out-of-core algorithms suffer from severe data movement penalties, programming complexity, and limited code reuse. To solve this, HPC sites have steadily increased DRAM capacity. However, this is not sustainable due to financial and environmental costs. A more elegant, low-cost, and portable solution is to expand memory to distributed multi-tiered storage. In this work, we propose MegaMmap: a software distributed shared memory (DSM) that enlarges effective memory capacity through intelligent tiered DRAM and storage management. MegaMmap provides workload-aware data organization, eviction, and prefetching policies to reduce DRAM consumption while ensuring speedy access to critical data. A variety of memory coherence optimizations are provided through an intuitive hinting system. Evaluations show that various workloads can be executed with a fraction of the DRAM while offering competitive performance.

## 中文摘要

HPC 中的大规模数据分析、科学仿真和深度学习代码会对远超主内存容量的数据进行海量计算。这些核外算法遭受严重的数据移动惩罚、编程复杂性和有限的代码复用。为解决这一问题，HPC 站点持续增加 DRAM 容量。然而，由于财务和环境成本，这不可持续。一种更优雅、低成本且可移植的解决方案是将内存扩展到分布式多级存储。在本工作中，我们提出 MegaMmap：一种软件分布式共享内存（DSM），通过智能的分层 DRAM 与存储管理来扩大有效内存容量。MegaMmap 提供负载感知的数据组织、驱逐和预取策略，以降低 DRAM 消耗同时确保对关键数据的快速访问。通过直观的提示系统提供了多种内存一致性优化。评测表明，各种负载可以在仅使用一小部分 DRAM 的情况下执行，同时提供有竞争力的性能。

## 英文关键词

HPC, Systems Software, Memory Tiering, Storage Tiering

## 中文关键词

HPC；系统软件；内存分层；存储分层

[返回 Storage Management](index.md) · [SC 2024 主页](../index.md)
