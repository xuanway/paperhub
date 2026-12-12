---
title: "METAL: Caching Multi-level Indexes in Domain-Specific Architectures"
description: "ASPLOS 2024 · Session 8B · METAL：在领域专用架构中缓存多级索引"
tags:
  - "ASPLOS2024"
  - "Domain-specific Architectures"
  - "Caches"
  - "Dataflow architectures"
---

# METAL: Caching Multi-level Indexes in Domain-Specific Architectures

**中文标题：** METAL：在领域专用架构中缓存多级索引

**所属 Session：** [Session 8B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Anagha Molakalmur Anil Kumar, Aditya Prasanna, Jonathan Balkind, Arrvindh Shriraman

**来源：** ASPLOS 2024 第 2 卷，pp. 715–729；[DOI](https://doi.org/10.1145/3620665.3640402)

## 英文摘要

State-of-the-art domain specific architectures (DSAs) work with sparse data, and need hardware support for index data-structures [31, 43, 57, 61]. Indexes are more space-efficient for sparse-data, and reduce DRAM bandwidth, if data reuse can be managed. However, indexes exhibit dynamic accesses, chase pointers, and need to walk-and-search. This inflates the working set and thrashes the cache. We observe that the cache organization itself is responsible for this behavior. We develop METAL, a portable caching idiom that enables DSAs to employ index data-structures. METAL decouples reuse of the index metadata from data reuse, and optimizes it independently. We propose two ideas: i) IX-Cache: A cache that leverages range tags to short-circuits index walks, and reduces the working set. IX-cache helps capture the trade-off between wider index nodes that maximize reach vs those that are closer to leaf and minimize walk latency. ii) Reuse Patterns: An interface to explicitly manage the cache. Patterns orchestrate cache insertions and bypass as we dynamically traverse different index regions. METAL improves performance vs. streaming DSAs by 7.8×, address-caches by 4.1×, and state-of-the-art DSA-cache [50] by 2.4×. We reduce DRAM energy by 1.6× vs. prior state-of-the-art.

## 中文摘要

最先进的领域专用架构（DSA）处理稀疏数据，需要针对索引数据结构的硬件支持。索引对稀疏数据更为节省空间，并且如果能管理好数据复用，还能降低 DRAM 带宽。然而，索引表现出动态访问、指针追逐，并需要遍历与搜索。这使工作集膨胀并导致缓存抖动。我们观察到缓存组织本身正是造成这一行为的原因。我们开发了 METAL，一种可移植的缓存惯用法（caching idiom），使 DSA 能够使用索引数据结构。METAL 将索引元数据的复用与数据复用解耦，并独立地对其进行优化。我们提出两个想法：i）IX-Cache：一种利用范围标签（range tags）来缩短索引遍历并减少工作集的缓存。IX-Cache 有助于把握更宽的索引节点（最大化可达范围）与更靠近叶子节点的索引节点（最小化遍历延迟）之间的权衡。ii）复用模式（Reuse Patterns）：一个显式管理缓存的接口。模式在我们动态遍历不同索引区域时编排缓存的插入与旁路。METAL 相比流式 DSA 提升性能 7.8×，相比地址缓存提升 4.1×，相比最先进的 DSA 缓存提升 2.4×。相比先前最先进技术，我们将 DRAM 能耗降低 1.6×。

## 英文关键词

Domain-specific Architectures ; Caches ; Dataflow architectures ; Indexes

## 中文关键词

领域专用架构；缓存；数据流架构；索引

[返回 Session 8B](index.md) · [ASPLOS 2024 主页](../index.md)