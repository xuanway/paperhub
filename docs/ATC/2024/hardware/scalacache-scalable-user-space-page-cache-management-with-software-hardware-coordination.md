---
title: "ScalaCache: Scalable User-Space Page Cache Management with Software-Hardware Coordination"
description: "ATC 2024 · Hardware · ScalaCache：软硬件协同的可扩展用户态页缓存管理"
tags:
  - "ATC2024"
  - "user-space page cache"
  - "computational storage drives"
  - "lockless resource management"
---

# ScalaCache: Scalable User-Space Page Cache Management with Software-Hardware Coordination

**中文标题：** ScalaCache：软硬件协同的可扩展用户态页缓存管理

**所属 Session：** [Hardware](index.md) · [ATC 2024](../index.md)

**作者：** Li Peng, Yuda An, You Zhou, Chenxi Wang, Qiao Li, Chuanning Cheng, Jie Zhang

**来源：** ATC 2024，pp. 1185–1202；[官方页面](https://www.usenix.org/conference/atc24/presentation/peng)

## 英文摘要

Due to the host-centric design principle, the existing page cache management suffers from CPU consumption, communication costs, and garbage collection (GC) interference. To address these challenges, we propose ScalaCache, a scalable user-space page cache with software-hardware coordination. Specifically, to reduce the host CPU overhead, we offload the cache management into computational storage drives (CSDs) and further merge the indirection layers in both the cache and flash firmware, which facilitates lightweight cache management. To further boost scalability, we build a lockless resource management framework that allows multiple CSD internal cores to manage the cache space concurrently. ScalaCache also aggregates the computing power of multiple CSDs to deliver scalable I/O performance. Moreover, ScalaCache reduces communication costs by trimming the I/O control path while mitigating GC interference via a GC-aware replacement policy, thereby enhancing its efficiency and performance stability. Our evaluation results reveal that ScalaCache exhibits 5.12× and 1.70× bandwidth improvements, respectively, compared to kernel page cache and the state-of-the-art user-space one. ScalaCache is open source and available at https://github.com/ChaseLab-PKU/ScalaCache.

## 中文摘要

由于以主机为中心的设计原则，现有页缓存管理存在 CPU 消耗、通信开销以及垃圾回收（GC）干扰等问题。为应对这些挑战，我们提出 ScalaCache，一个软硬件协同的可扩展用户态页缓存。具体而言，为降低主机 CPU 开销，我们将缓存管理卸载到计算存储盘（CSD）中，并进一步合并缓存与闪存固件中的间接层，从而实现轻量级缓存管理。为进一步提升可扩展性，我们构建了一个无锁资源管理框架，允许多个 CSD 内部核心并发管理缓存空间。ScalaCache 还聚合多块 CSD 的算力，以提供可扩展的 I/O 性能。此外，ScalaCache 通过精简 I/O 控制路径降低通信开销，并通过 GC 感知的替换策略缓解 GC 干扰，从而提升其效率与性能稳定性。我们的评估结果显示，与内核页缓存和最先进的用户态页缓存相比，ScalaCache 的带宽分别提升 5.12× 与 1.70×。ScalaCache 已开源，可在 https://github.com/ChaseLab-PKU/ScalaCache 获取。

## 英文关键词

user-space page cache ; computational storage drives ; lockless resource management ; garbage collection interference ; GC-aware replacement policy

## 中文关键词

用户态页缓存；计算存储盘；无锁资源管理；垃圾回收干扰；GC 感知替换策略

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
