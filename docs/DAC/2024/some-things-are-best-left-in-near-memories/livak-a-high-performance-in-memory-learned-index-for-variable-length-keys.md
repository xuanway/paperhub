---
title: "LIVAK: A High-Performance In-Memory Learned Index for Variable-Length Keys"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · LIVAK：面向变长键的高性能内存学习索引"
tags:
  - "DAC2024"
  - "In-Memory index"
  - "Learned index"
  - "Variable-length key"
---

# LIVAK: A High-Performance In-Memory Learned Index for Variable-Length Keys

**中文标题：** LIVAK：面向变长键的高性能内存学习索引

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Zhaole Chu, Zhou Zhang, Peiquan Jin, Xiaoliang Wang, Yongping Luo, Xujian Zhao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a174；[DOI](https://doi.org/10.1145/3649329.3657385)

## 英文摘要

In-memory learned index has been an efficient approach supporting in-memory fast data access. However, existing learned indexes are inefficient in supporting variable-length keys. To address this issue, we propose a new in-memory learned index called LIVAK that adopts a hybrid structure involving trie, learned index, and B+- tree. Each node indexes an 8-byte slice of keys, and we use learned indexes for large nodes but B+-trees for small nodes. Also, LIVAK presents a character re-encoding mechanism to avoid performance degradation. We compare LIVAK with B+-tree, Masstree, and SIndex on various datasets and workloads, and the results suggest the efficiency of LIVAK.

## 中文摘要

内存学习索引一直是支撑内存中快速数据访问的一种高效方法。然而，现有的学习索引在支持变长键方面效率不高。为解决这一问题，我们提出了一种新的内存学习索引，称为 LIVAK，它采用由 trie、学习索引和 B+ 树构成的混合结构。每个节点为键的一个 8 字节切片建立索引，并且我们对大节点使用学习索引，而对小节点使用 B+ 树。此外，LIVAK 提出了一种字符重编码机制以避免性能下降。我们在多种数据集与工作负载上将 LIVAK 与 B+ 树、Masstree 和 SIndex 进行比较，结果表明 LIVAK 具有高效性。

## 英文关键词

In-Memory index ; Learned index ; Variable-length key ; trie structure ; B+ tree

## 中文关键词

内存索引；学习索引；变长键；trie 结构；B+ 树

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
