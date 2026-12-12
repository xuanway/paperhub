---
title: "Wormhole Filters: Caching Your Hash on Persistent Memory"
description: "EuroSys 2024 · Session E · Wormhole Filters：把哈希缓存在持久内存上"
tags:
  - "EuroSys2024"
  - "Approximate Membership Query"
  - "Probabilistic Data Structure"
  - "Persistent Memory"
---

# Wormhole Filters: Caching Your Hash on Persistent Memory

**中文标题：** Wormhole Filters：把哈希缓存在持久内存上

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Hancheng Wang, Haipeng Dai, Rong Gu（State Key Laboratory for Novel Software Technology, Nanjing University, Nanjing, China）；Youyou Lu（Tsinghua University）；Jiaqi Zheng, Jingsong Dai, Shusen Chen（State Key Laboratory for Novel Software Technology, Nanjing University, Nanjing, China）；Zhiyuan Chen, Shuaituan Li（Huawei Technologies Co., Ltd）；Guihai Chen（State Key Laboratory for Novel Software Technology, Nanjing University, Nanjing, China）

**来源：** EuroSys 2024，pp. 456–471；[DOI](https://doi.org/10.1145/3627703.3629590)

## 英文摘要

Approximate membership query (AMQ) data structures can approximately determine whether an element is in the set with high efficiency. They are widely used in distributed systems, database systems, bioinfor matics, IoT applications, data stream mining, etc. However, the memory consumption of AMQ data structures grows rapidly as the data scale grows,which limits the system'sa bility to process am as sive amount of data. The emerging persistent memory provides a close-to-DRAM access speed and terabyte-level capacity, facilitating AMQ data structures to handle massive data.Nevertheless, existing AMQ data structures perform poorly on persistent memory due to intensive random accesses and/or sequential writes. Therefore, we propose a novel AMQ data structure called wormhole filter, which achieves high performance on persistent memory by reducing random accesses and sequential writes. In addition, we reduce the number of In addition, we reduce the number of log records for lower recovery overhead. Theoretical analysis and experimental results show that wormhole filters significantly outperform competitive state-of-the-art AMQ data structures. Forexample, wormhole filters achieve 23.26× insertion throughput, 1.98× positive lookup throughput, and 8.82× deletion throughput of the best competing baseline.

## 中文摘要

近似成员查询（AMQ）数据结构能够以很高的效率近似地判断某个元素是否在集合中。它们被广泛应用于分布式系统、数据库系统、生物信息学、物联网应用、数据流挖掘等领域。然而，随着数据规模的增长，AMQ 数据结构的内存消耗迅速增加，这限制了系统处理海量数据的能力。新兴的持久内存提供了接近 DRAM 的访问速度和 TB 级容量，有助于 AMQ 数据结构处理海量数据。然而，由于密集的随机访问和/或顺序写，现有的 AMQ 数据结构在持久内存上表现不佳。因此，我们提出了一种新的 AMQ 数据结构，称为虫洞过滤器（wormhole filter），它通过减少随机访问与顺序写，在持久内存上实现了高性能。此外，我们减少了日志记录的数量，以降低恢复开销。理论分析与实验结果表明，虫洞过滤器显著优于具有竞争力的最先进 AMQ 数据结构。例如，与最佳的竞争基线相比，虫洞过滤器在插入吞吐、正向查询吞吐与删除吞吐上分别达到 23.26×、1.98× 与 8.82×。

## 英文关键词

Approximate Membership Query; Probabilistic Data Structure; Persistent Memory; Cuckoo Filter

## 中文关键词

近似成员查询；概率数据结构；持久内存；布谷鸟过滤器

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
