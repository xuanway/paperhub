---
title: "Puddles: Application-Independent Recovery and Location-Independent Data for Persistent Memory"
description: "EuroSys 2024 · Session G · Puddles：面向持久内存的应用无关恢复与位置无关数据"
tags:
  - "EuroSys2024"
  - "PMEM programming library"
  - "Non-volatile memory"
  - "Crash consistency"
---

# Puddles: Application-Independent Recovery and Location-Independent Data for Persistent Memory

**中文标题：** Puddles：面向持久内存的应用无关恢复与位置无关数据

**所属 Session：** [Session G](index.md) · [EuroSys 2024](../index.md)

**作者：** Suyash Mahar, Mingyao Shen, TJ Smith（UC San Diego）；Joseph Izraelevitz（University of Colorado, Boulder）；Steven Swanson（UCSD）

**来源：** EuroSys 2024，pp. 575–589；[DOI](https://doi.org/10.1145/3627703.3629555)

## 英文摘要

In this paper, we argue that current work has failed to provide a comprehensive and maintainable in-memory representation for persistent memory. PM data should be easily mappable into a process address space, shareable across processes,shippable between machines,consistent after ac ra sh, and accessible to legacy code with fast, efficient pointers as first-class abstractions. Whileexistingsystemshaveprovidednicetieslike mmap() basedload/storeaccess,they have not be enable to support all these necessary properties due to conflicting requirements. We propose Puddles, a new persistent memory abstraction, to solve these problems. Puddles provide application-independent recovery after a power outage; they make recovery from a system failure a system-level property of the stored data rather than the responsi bility of the programs thataccessit.Puddlesusenativepointers,so they are compatible with existing code. Finally, Puddles implement support for sharing and shipping of PM data between processes and systems without expensive serialization and deserialization. Compared to existing systems, Puddles are at least as fast asandupto1.34× fasterthanPMDKwhilebeingcompetitive withotherPMlibrariesacrossYCSBworkloads.Moreover,to demonstrate Puddles' ability to relocate data, we showcase a sensor network data-aggregation workload that results in a 4.7× speedup over PMDK.

## 中文摘要

在本文中，我们认为当前的工作未能为持久内存提供一种全面且可维护的内存内表示。持久内存（PM）数据应当能够轻松映射到进程地址空间中、在进程之间共享、在机器之间迁移、在崩溃之后保持一致，并且能够以快速且高效的指针作为一等抽象供遗留代码访问。尽管现有系统提供了诸如基于 mmap() 的 load/store 访问之类的便利特性，但由于需求之间存在冲突，它们并不能支持上述全部必要属性。我们提出 Puddles，一种新的持久内存抽象，以解决这些问题。Puddles 在断电之后提供与应用无关的恢复能力；它把系统故障后的恢复变成所存储数据的一项系统级属性，而不是访问这些数据的程序的责任。Puddles 使用原生指针，因此能够与现有代码兼容。最后，Puddles 实现了在进程之间以及系统之间共享和迁移 PM 数据的支持，而无需代价高昂的序列化与反序列化。与现有系统相比，在各类 YCSB 负载下，Puddles 的速度至少与 PMDK 相当、最高快 1.34×，并与其他 PM 库具有竞争力。此外，为展示 Puddles 迁移数据的能力，我们展示了一个传感器网络数据聚合负载，其结果相比 PMDK 取得了 4.7× 的加速。

## 英文关键词

PMEM programming library; Non-volatile memory; Crash consistency

## 中文关键词

PMEM 编程库；非易失内存；崩溃一致性

[返回 Session G](index.md) · [EuroSys 2024 主页](../index.md)
