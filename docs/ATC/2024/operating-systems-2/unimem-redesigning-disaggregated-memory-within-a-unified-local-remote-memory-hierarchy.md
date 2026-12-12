---
title: "UniMem: Redesigning Disaggregated Memory within A Unified Local-Remote Memory Hierarchy"
description: "ATC 2024 · Operating Systems 2 · UniMem：在统一的本地-远程内存层次中重新设计分解式内存"
tags:
  - "ATC2024"
  - "disaggregated memory"
  - "cache-coherent"
  - "local-remote memory hierarchy"
---

# UniMem: Redesigning Disaggregated Memory within A Unified Local-Remote Memory Hierarchy

**中文标题：** UniMem：在统一的本地-远程内存层次中重新设计分解式内存

**所属 Session：** [Operating Systems 2](index.md) · [ATC 2024](../index.md)

**作者：** Yijie Zhong, Minqiang Zhou, Zhirong Shen, Jiwu Shu

**来源：** ATC 2024，pp. 463–478；[官方页面](https://www.usenix.org/conference/atc24/presentation/zhong)

## 英文摘要

Disaggregated memory (DM) has been proposed as a feasible solution towards scaling memory capacity. A variety of memory disaggregation approaches have been introduced to facilitate the practical use of DM. The cache-coherent-based DM system, which relies on cache-coherent accelerator, can offer network-attached memory as NUMA memory. However, the current cache-coherent-based DM system introduces an extra address translation for each remote memory access. Meanwhile, the local cache mechanism of existing approaches overlooks the inherent issues of cache thrashing and pollution that arise from DM system. This paper presents UniMem , a cache-coherent-based DM system that proposes a unified local-remote memory hierarchy to remove extra indirection layer on remote memory access path. To optimize local memory utilization, UniMem redesigns the local cache mechanism to prevent cache thrashing and pollution. Furthermore, UniMem puts forth a page migration mechanism that promotes frequently used pages from device-attached memory to host memory based not only on page hotness but also on hotness fragmentation. Compared to state-of-the-art systems, UniMem reduces the average memory access time by up to 76.4% and offers substantial improvement in terms of data amplification.

## 中文摘要

内存分解（DM）已被提出作为扩展内存容量的一种可行方案。为促进 DM 的实际使用，人们提出了多种内存分解方法。基于缓存一致性的 DM 系统依赖缓存一致性加速器，可将网络附属内存作为 NUMA 内存提供。然而，当前基于缓存一致性的 DM 系统为每次远程内存访问引入了额外的地址转换。同时，现有方案的本地缓存机制忽略了 DM 系统中固有的缓存抖动（cache thrashing）与污染问题。本文提出 UniMem，一种基于缓存一致性的 DM 系统，它提出统一的本地-远程内存层次，以消除远程内存访问路径上的额外间接层。为优化本地内存利用率，UniMem 重新设计了本地缓存机制以防止缓存抖动与污染。此外，UniMem 提出一种页迁移机制，不仅基于页面热度、还基于热度碎片化，把频繁使用的页面从设备附属内存提升到主机内存。与最先进的系统相比，UniMem 将平均内存访问时间最多降低 76.4%，并在数据放大（data amplification）方面带来显著改善。

## 英文关键词

disaggregated memory ; cache-coherent ; local-remote memory hierarchy ; page migration ; cache thrashing

## 中文关键词

内存分解；缓存一致性；本地-远程内存层次；页迁移；缓存抖动

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
