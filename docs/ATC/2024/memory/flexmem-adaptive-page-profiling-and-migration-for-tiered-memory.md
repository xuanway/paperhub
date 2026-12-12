---
title: "FlexMem: Adaptive Page Profiling and Migration for Tiered Memory"
description: "ATC 2024 · Memory · FlexMem：面向分层内存的自适应页面剖析与迁移"
tags:
  - "ATC2024"
  - "tiered memory"
  - "page profiling"
  - "page migration"
---

# FlexMem: Adaptive Page Profiling and Migration for Tiered Memory

**中文标题：** FlexMem：面向分层内存的自适应页面剖析与迁移

**所属 Session：** [Memory](index.md) · [ATC 2024](../index.md)

**作者：** Dong Xu, Junhee Ryu, Jinho Baek, Kwangsik Shin, Pengfei Su, Dong Li

**来源：** ATC 2024，pp. 817–834；[官方页面](https://www.usenix.org/conference/atc24/presentation/xu-dong)

## 英文摘要

Tiered memory, combining multiple memory components with different performance and capacity, provides a costeffective solution to increase memory capacity and improve memory utilization. The existing system software to manage tiered memory often has limitations: (1) rigid memory profiling methods that cannot timely capture emerging memory access patterns or lose profiling quality, (2) rigid page demotion (i.e., the number of pages for demotion is driven by an invariant requirement on free memory space), and (3) rigid warm page range (i.e., emerging hot pages) that leads to unnecessary page demotion from fast to slow memory. To address the above limitations, we introduce FlexMem, a page profiling and migration system for tiered memory. FlexMem combines the performance counter-based and page hinting fault-based profiling methods to improve profiling quality, dynamically decides the number of pages for demotion based on the needs of accommodating hot pages (i.e., frequently accessed pages), and dynamically decides the warm page range based on how often the pages in the range is promoted to hot pages. We evaluate FlexMem with common memory-intensive benchmarks. Compared to the state-of-the-art (Tiering-0.8, TPP, and MEMTIS), FlexMem improves performance by 32%, 23%, and 27% on average respectively.

## 中文摘要

分层内存将多个具有不同性能和容量的内存组件结合起来，为增加内存容量和提高内存利用率提供了高性价比的方案。现有的分层内存系统软件往往存在局限：（1）僵化的内存剖析方法无法及时捕获新出现的访存模式，或者会损失剖析质量；（2）僵化的页面降级（即降级的页面数量由对空闲内存空间的不变需求驱动）；（3）僵化的温页范围（即新出现的热页），导致不必要的页面从快内存降级到慢内存。为解决上述局限，我们提出 FlexMem，一个面向分层内存的页面剖析与迁移系统。FlexMem 结合基于性能计数器和基于页面提示缺页的剖析方法以提升剖析质量，根据容纳热页（即被频繁访问的页面）的需要动态决定降级的页面数量，并根据该范围内页面被提升为热页的频率动态决定温页范围。我们用常见的访存密集型基准评估 FlexMem。与最先进方案（Tiering-0.8、TPP 和 MEMTIS）相比，FlexMem 平均分别提升性能 32%、23% 和 27%。

## 英文关键词

tiered memory ; page profiling ; page migration ; page hinting ; performance counter

## 中文关键词

分层内存；页面剖析；页面迁移；页面提示；性能计数器

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
