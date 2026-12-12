---
title: "MTM: Rethinking Memory Profiling and Migration for Multi-Tiered Large Memory"
description: "EuroSys 2024 · Session I · MTM：重新思考多层级大内存的内存剖析与迁移"
tags:
  - "EuroSys2024"
  - "Heterogeneous Memory Systems"
  - "Profiling"
  - "Memory Management"
---

# MTM: Rethinking Memory Profiling and Migration for Multi-Tiered Large Memory

**中文标题：** MTM：重新思考多层级大内存的内存剖析与迁移

**所属 Session：** [Session I](index.md) · [EuroSys 2024](../index.md)

**作者：** Jie Ren（William & Mary）；Dong Xu（University of California, Merced）；Junhee Ryu, Kwangsik Shin, Daewoo Kim（SK hynix）；Dong Li（University of California, Merced）

**来源：** EuroSys 2024，pp. 803–817；[DOI](https://doi.org/10.1145/3627703.3650075)

## 英文摘要

Multi-terabyte large memory systems are often characterized by more than two memory tiers with different latency and bandwidth. Multi-tiered large memory systems call for rethinking of memory profiling and migration because of the unique problems unseen in the traditional memory systems with smaller capacity and fewer tiers. We developMTM, an application-transparentM ultiT ieredM emory management framework, based on three principles: (1) connecting the control of profiling overhead with the profiling mechanism for high-quality profiling; (2) building a universal page migration policy on the complex multi-tiered memory for high performance; and (3) introducing huge page awareness. We evaluate MTM using common big-data applications with realistic working sets (hundreds of GB to 1 TB). MTM outperforms seven solutions by up to 42% (17% on average)

## 中文摘要

多 TB 级的大内存系统往往具有两个以上具有不同延迟和带宽的内存层级。多层级大内存系统要求我们重新思考内存剖析与迁移，因为其中存在传统容量更小、层级更少的内存系统中未曾出现过的独特问题。我们开发了 MTM，一个应用透明的多层级内存管理框架，它基于三条原则：(1) 将剖析开销的控制与剖析机制联系起来，以实现高质量的剖析；(2) 在复杂的多层级内存之上构建通用的页迁移策略，以获得高性能；(3) 引入大页感知。我们使用具有真实工作集（数百 GB 到 1 TB）的常见大数据应用对 MTM 进行了评估。MTM 相比七种方案最高提升 42%（平均 17%）。

## 英文关键词

Heterogeneous Memory Systems; Profiling; Memory Management

## 中文关键词

异构内存系统；内存剖析；内存管理

[返回 Session I](index.md) · [EuroSys 2024 主页](../index.md)
