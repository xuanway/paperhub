---
title: "CCL-BTree: A Crash-Consistent Locality-Aware B+-Tree for Reducing XPBuffer-Induced Write Amplification in Persistent Memory"
description: "EuroSys 2024 · Session E · CCL-BTree：一种崩溃一致且局部性感知的 B+-Tree，用于减少持久内存中 XPBuffer 引发的写放大"
tags:
  - "EuroSys2024"
  - "Persistent Memory"
  - "Index Structures"
  - "B+-Tree"
---

# CCL-BTree: A Crash-Consistent Locality-Aware B+-Tree for Reducing XPBuffer-Induced Write Amplification in Persistent Memory

**中文标题：** CCL-BTree：一种崩溃一致且局部性感知的 B+-Tree，用于减少持久内存中 XPBuffer 引发的写放大

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Zhenxin Li, Shuibing He, Zheng Dang, Peiyi Hong（Zhejiang University）；Xuechen Zhang（Washington State University Vancouver）；Rui Wang, Fei Wu（Zhejiang University）

**来源：** EuroSys 2024，pp. 441–455；[DOI](https://doi.org/10.1145/3627703.3629582)

## 英文摘要

In persistent B -Tree, random updates of small key-value (KV) pairs will cause severe XPBuffer-induced write amplification (XBI-amplification) because CPU cacheline size is smaller than media access granularity in persistent memory (PM). Weobserve that XBI-amplification directly determines the application performance when the PM bandwidth is exhausted in multi-thread scenarios. However, none of the existing work can efficiently address the XBI-amplification issue while maintaining superior range query performance. In this paper, we design a novel crash-consistent locality-aware B -Tree (CCL-BTree). It preserves the key order between adjacent leaf nodes for efficient range query and proposes a leaf-node centric buffering strategy that merges writes and then flushes them together to reduce the number of flushes to the PM media. For crash-consistency, all the buffered KVs are recorded in write-ahead logs. CCL-BTree further devises write-conservative logging to skip unnecessary log operations, and locality-aware garbage collection to avoid random PM writes in reclaiming log data. Our experiments show that CCL-BTree reduces the XBI-amplification by up to 81%, improves the insert throughput by up to 9.35×, and achieves good range query performance compared to state-of-the-art persistent B -Trees.

## 中文摘要

在持久性 B+-Tree 中，由于 CPU cacheline 的大小小于持久内存（PM）中的介质访问粒度，小键值（KV）对的随机更新会造成严重的 XPBuffer 引发的写放大（XBI-amplification）。我们观察到，在多线程场景下 PM 带宽被耗尽时，XBI 写放大直接决定了应用性能。然而，现有工作都无法在保持优越范围查询性能的同时高效地解决 XBI 写放大问题。本文设计了一种新颖的崩溃一致性且局部性感知的 B+-Tree（CCL-BTree）。它在相邻叶节点之间保持键的有序性，从而支持高效的范围查询，并提出一种以叶节点为中心的缓冲策略，将写操作合并后再一起刷写，以减少向 PM 介质刷写的次数。为保证崩溃一致性，所有被缓冲的 KV 都记录在预写日志（write-ahead log）中。CCL-BTree 进一步设计了写保守日志（write-conservative logging）以跳过不必要的日志操作，并设计了局部性感知的垃圾回收，以避免在回收日志数据时产生随机的 PM 写。我们的实验表明，与最先进的持久性 B+-Tree 相比，CCL-BTree 将 XBI 写放大最多降低 81%，将插入吞吐最多提升 9.35×，并取得了良好的范围查询性能。

## 英文关键词

Persistent Memory; Index Structures; B+-Tree

## 中文关键词

持久内存；索引结构；B+ 树

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
