---
title: "LazyBarrier: Reconstructing Android IO Stack for Barrier-Enabled Flash Storage"
description: "ASPLOS 2024 · Session 9B · LazyBarrier：为屏障使能闪存存储重构 Android IO 栈"
tags:
  - "ASPLOS2024"
  - "Operating system"
  - "Flash storage"
  - "File system"
---

# LazyBarrier: Reconstructing Android IO Stack for Barrier-Enabled Flash Storage

**中文标题：** LazyBarrier：为屏障使能闪存存储重构 Android IO 栈

**所属 Session：** [Session 9B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuanyi Zhang, Heng Zhang, Wenbin Cao, Xing He, Daejun Park, Jinyoung Choi, SungJun Park

**来源：** ASPLOS 2024 第 2 卷，pp. 601–615；[DOI](https://doi.org/10.1145/3620665.3640370)

## 英文摘要

Costly synchronous write—a.k.a., fsync()—is a common approach to preserve the storage order of data. Android smartphones use No-Barrier by default to improve fsync() performance. Recently, Barrier-Enabled IO Stack (BEIOS) provides an efficient order-preserving method for flash storage by barrier write commands (BWCs). However, our evaluation shows that BEIOS suffers from performance degradation in multi-threaded scenarios since BWCs increase linearly with the number of threads. This paper proposes LazyBarrier, a new order-preserving IO stack mainly involving order-preserving write (OPW) Model, the Lazy Issue algorithm, modified F2FS, and Barrier Scheduling. OPW Model is based on Finite Automata and defines state transition in OPW. Lazy Issue is a novel algorithm that minimizes BWCs. F2FS is modified to support OPW, and Barrier Scheduling solves the ordering problem in multi-queue block layer. The experiments on Android smartphones show that, compared with BEIOS, LazyBarrier improves OPW performance by 73% and 29% under the FIO benchmark and in real applications respectively. And LazyBarrier also outperforms BEIOS by 19% in dbench workload in servers.

## 中文摘要

昂贵的同步写——即 fsync()——是保持数据存储顺序的常用方法。Android 智能手机默认使用 No-Barrier 来提升 fsync() 性能。最近，屏障使能 IO 栈（BEIOS）通过屏障写命令（BWC）为闪存存储提供了一种高效的保序方法。然而，我们的评估表明，BEIOS 在多线程场景下会遭遇性能下降，因为 BWC 的数量随线程数线性增长。本文提出 LazyBarrier，一种新的保序 IO 栈，主要涉及保序写（OPW）模型、Lazy Issue 算法、修改后的 F2FS 以及屏障调度。OPW 模型基于有限自动机，定义了 OPW 中的状态转移。Lazy Issue 是一种最小化 BWC 的新算法。F2FS 经过修改以支持 OPW，屏障调度解决了多队列块层中的排序问题。在 Android 智能手机上的实验表明，与 BEIOS 相比，LazyBarrier 在 FIO 基准和真实应用下分别将 OPW 性能提升 73% 和 29%。在服务器上的 dbench 工作负载中，LazyBarrier 也以 19% 的优势优于 BEIOS。

## 英文关键词

Operating system ; Flash storage ; File system

## 中文关键词

操作系统；闪存存储；文件系统

[返回 Session 9B](index.md) · [ASPLOS 2024 主页](../index.md)