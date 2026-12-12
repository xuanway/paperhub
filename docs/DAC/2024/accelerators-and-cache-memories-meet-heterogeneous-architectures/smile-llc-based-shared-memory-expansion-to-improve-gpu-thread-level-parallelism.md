---
title: "SMILE: LLC-based Shared Memory Expansion to Improve GPU Thread Level Parallelism"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · SMILE：基于 LLC 的共享内存扩展以提升 GPU 线程级并行性"
tags:
  - "DAC2024"
  - "last-level cache"
  - "shared memory expansion"
  - "GPU thread occupancy"
---

# SMILE: LLC-based Shared Memory Expansion to Improve GPU Thread Level Parallelism

**中文标题：** SMILE：基于 LLC 的共享内存扩展以提升 GPU 线程级并行性

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Tianyu Guo, Xuanteng Huang, Kan Wu, Xianwei Zhang, Nong Xiao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a45；[DOI](https://doi.org/10.1145/3649329.3655906)

## 英文摘要

While designed for massive parallelism, GPUs are frequently suffering from low thread occupancy and limited data throughput, which are typically attributed to constrained on-chip resources, such as shared memory and register file. To alleviate the pressure, last-level cache (LLC) is being substantially enlarged to support continuously growing computation and to shrink the off-chip data traffic. Nevertheless, applications can be challenging to fully utilize the excessive LLC spaces. Towards the issue, we propose to manage partial LLC in an software way instead to expand precious shared memory (SMEM), named as SMILE, helping to alleviate the low thread occupancy. SMILE splits the monolithic LLC into normal data cache and new software region, with the latter being to extend the limited SMEM. For adapting to diverse application characteristics, SMILE enables multiple splitting grades and determines the appropriate partition via online profiling. Experimental results show that SMILE achieves average performance improvements of 14.7% and 8.4% respectively, compared to the default baseline and prior state-of-the-art.

## 中文摘要

尽管 GPU 是为大规模并行计算而设计的，但它们常常受困于线程占用率低和数据吞吐受限的问题，这通常归因于片上资源（如共享内存和寄存器堆）的约束。为缓解这一压力，末级缓存（LLC）正被大幅扩容，以支撑不断增长的计算需求并减少片外数据流量。然而，应用往往难以充分利用这些过剩的 LLC 空间。针对这一问题，我们提出以软件方式管理部分 LLC，从而扩展宝贵的共享内存（SMEM），命名为 SMILE，以帮助缓解线程占用率低的问题。SMILE 将整体 LLC 划分为普通数据缓存和新的软件区域，后者用于扩展有限的 SMEM。为适应多样的应用特征，SMILE 支持多种划分等级，并通过在线分析（online profiling）确定合适的分区。实验结果表明，相较于默认基线和此前的先进方案，SMILE 分别实现了 14.7% 和 8.4% 的平均性能提升。

## 英文关键词

last-level cache ; shared memory expansion ; GPU thread occupancy ; software-managed cache ; online profiling

## 中文关键词

末级缓存；共享内存扩展；GPU 线程占用率；软件管理缓存；在线分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
