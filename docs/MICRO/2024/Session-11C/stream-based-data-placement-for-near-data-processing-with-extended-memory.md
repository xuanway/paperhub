---
title: "Stream-Based Data Placement for Near-Data Processing with Extended Memory"
description: "MICRO 2024 · Session 11C · 面向扩展内存近数据处理的数据流式放置"
tags:
  - "MICRO2024"
  - "Near-Data Processing"
  - "CXL"
  - "Caching"
---

# Stream-Based Data Placement for Near-Data Processing with Extended Memory

**中文标题：** 面向扩展内存近数据处理的数据流式放置

**所属 Session：** [Session 11C](index.md) · [MICRO 2024](../index.md)

**作者：** Yiwei Li, Boyu Tian, Yi Ren, Mingyu Gao

**来源：** MICRO 2024，pp. 1648–1662；[DOI](https://doi.org/10.1109/MICRO61859.2024.00120)

## 英文摘要

The data access bottleneck in memory-intensive applications has motivated various architectural innovations in the main memory system, with Near-Data Processing (NDP) and Compute Express Link (CXL) as two recent prominent representations. In this work, we focus on addressing the memory capacity limitation of 3D-stacked NDP systems using CXL-based extended memory, where the DRAM space of the 3D NDP stacks is used as the cache of the CXL-based memory. Nevertheless, this architecture exhibits unique challenges to address the significant interconnect latency and expensive metadata management problems. We propose NDPExt, a hardware-software co-design approach to achieve efficient NDP with extended memory. On the hardware side, NDPExt uses coarse-grained data streams rather than conventional fine-grained cachelines to manage the NDP stacks as a distributed DRAM cache, in order to reduce metadata cost and apply custom optimizations to different data. On the software side, NDPExt periodically derives the optimized cache configuration to allocate the DRAM cache space to each stream based on profiled miss behaviors. The configuration co-optimizes capacity sizing, spatial placement, and data replication. Combining the two techniques allows NDPExt to achieve 1.41× on average and up to 2.43× performance improvements over state-of-the-art cache management solutions.

## 中文摘要

访存密集型应用中的数据访问瓶颈，推动了主存系统上的多种架构创新，其中近数据处理（NDP）与计算快速链路（CXL）是近期的两个突出代表。本工作聚焦于利用基于 CXL 的扩展内存来解决三维堆叠 NDP 系统的内存容量限制——把三维 NDP 堆叠的 DRAM 空间用作 CXL 内存的缓存。然而，该架构在应对显著的互连时延与昂贵的元数据管理问题方面存在独特挑战。我们提出 NDPExt，一种软硬件协同设计方法，以实现带扩展内存的高效 NDP。在硬件侧，NDPExt 采用粗粒度数据流（data stream）而非传统的细粒度缓存行，把 NDP 堆叠作为分布式 DRAM 缓存来管理，以降低元数据开销并针对不同数据施加定制优化。在软件侧，NDPExt 依据剖析得到的缺失行为，周期性推导出优化的缓存配置，把 DRAM 缓存空间分配给各数据流。该配置协同优化容量大小、空间放置与数据复制。两种技术相结合，使 NDPExt 相比最先进的缓存管理方案取得平均 1.41×、最高 2.43× 的性能提升。

## 英文关键词

near-data processing; CXL; caching; streams

## 中文关键词

近数据处理；CXL；缓存；数据流

[返回 Session 11C](index.md) · [MICRO 2024 主页](../index.md)
