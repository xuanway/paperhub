---
title: "TAPMM: A Traffic-Aware Page Mapping Method for Multi-level NUMA Systems"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · TAPMM：面向多级 NUMA 系统的流量感知页映射方法"
tags:
  - "DAC2024"
  - "Memory allocator"
  - "Traffic-aware"
  - "Multi-level NUMA"
---

# TAPMM: A Traffic-Aware Page Mapping Method for Multi-level NUMA Systems

**中文标题：** TAPMM：面向多级 NUMA 系统的流量感知页映射方法

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Fengkun Dong, Guoqing Xiao, Haotian Wang, Yikun Hu, Kenli Li, Wangdong Yang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a238；[DOI](https://doi.org/10.1145/3649329.3656503)

## 英文摘要

With the development of chiplet technology, the architecture of Non-Uniform Memory Access (NUMA) has become increasingly intricate. The placement of memory page significantly influences application performance in NUMA systems. We found that memory access bottlenecks occur between high-level NUMA domains consisting of multiple chiplets. In this paper, we introduce a TrafficAware Page Mapping Method (TAPMM) designed for multi-level NUMA systems. TAPMM conceptualizes the multi-level NUMA system as a memory access tree, utilizing hardware performance events to be aware of system traffic and identify the optimal page mapping method for bandwidth efficiency. Our experiments demonstrate that TAPMM achieves a speedup of up to 2.12× on a real commodity machine compared to existing optimization tools.

## 中文摘要

随着芯粒技术的发展，非统一内存访问（NUMA）的架构变得日益复杂。内存页的放置显著影响 NUMA 系统中应用的性能。我们发现，内存访问瓶颈出现在由多个芯粒构成的高层级 NUMA 域之间。本文提出一种面向多级 NUMA 系统的流量感知页映射方法（TAPMM）。TAPMM 将多级 NUMA 系统概念化为一棵内存访问树，利用硬件性能事件感知系统流量，并为带宽效率确定最优的页映射方式。我们的实验表明，与现有优化工具相比，TAPMM 在真实的商用机器上取得高达 2.12× 的加速。

## 英文关键词

Memory allocator ; Traffic-aware ; Multi-level NUMA ; Page Mapping ; Bandwidth Efficiency

## 中文关键词

内存分配器；流量感知；多级 NUMA；页映射；带宽效率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
