---
title: "Kimbap: A Node-Property Map System for Distributed Graph Analytics"
description: "ASPLOS 2024 · Session 2C · Kimbap：面向分布式图分析的节点属性映射系统"
tags:
  - "ASPLOS2024"
  - "distributed graph analytics"
  - "vertex-centric programming"
  - "node-property map"
---

# Kimbap: A Node-Property Map System for Distributed Graph Analytics

**中文标题：** Kimbap：面向分布式图分析的节点属性映射系统

**所属 Session：** [Session 2C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hochan Lee, Roshan Dathathri, Keshav Pingali

**来源：** ASPLOS 2024 第 2 卷，pp. 566–581；[DOI](https://doi.org/10.1145/3620665.3640421)

## 英文摘要

Most distributed graph analytics systems such as Gemini, Gluon, and SympleGraph support a computational model in which node properties are updated iteratively using properties of adjacent neighbors of those nodes. However, there are many algorithms that cannot be expressed in this model, such as the Louvain algorithm for community detection and the Shiloach-Vishkin algorithm for connected components. These algorithms may be more efficient or may produce better quality output than simpler algorithms that can be expressed using updates only from adjacent vertices. This paper describes Kimbap, a distributed graph analytics programming framework, and its high-performance implementation that addresses this problem. Kimbap supports general vertex-centric algorithms by permitting the computation at a node to read and write properties of any node in the graph, not just its adjacent neighbors. The programming model allows programmers to specify iterative graph analytics applications, while the Kimbap compiler automatically generates the required communication code, and the Kimbap runtime organizes and synchronizes node-property pairs across the distributed-memory machines. The underlying system uses a distributed node-property map that is optimized for highly concurrent sparse reductions by using a graph-partition-aware sparse representation and by avoiding thread conflicts, thereby eliminating a major bottleneck that throttles performance in systems like Pregel that also support general vertex programs. Our experiments on CPU clusters with up to 256 machines (roughly 12000 threads total) show that (1) Louvain clustering algorithm in Kimbap is on average 4× faster than the state-of-the-art hand-optimized implementation for the same algorithm and (2) Kimbap matches or outperforms the state-of-the-art distributed graph analytics system for algorithms that can be expressed in both systems.

## 中文摘要

大多数分布式图分析系统（如 Gemini、Gluon 和 SympleGraph）支持一种计算模型，其中节点属性通过相邻邻居的属性被迭代更新。然而，有许多算法无法在该模型中表达，例如用于社区发现的 Louvain 算法和用于连通分量的 Shiloach-Vishkin 算法。相比那些只能用相邻顶点更新来表达的更简单算法，这些算法可能更高效，或能产生质量更好的输出。本文介绍 Kimbap，一个分布式图分析编程框架，以及其针对该问题的高性能实现。Kimbap 允许一个节点上的计算读写图中任意节点的属性（而不仅仅是其相邻邻居），从而支持一般的以顶点为中心的算法。该编程模型允许程序员指定迭代式图分析应用，而 Kimbap 编译器自动生成所需的通信代码，Kimbap 运行时则组织并同步跨分布式内存机器的节点-属性对。底层系统使用一个分布式节点-属性映射，它通过采用图划分感知的稀疏表示并避免线程冲突，针对高度并发的稀疏归约进行了优化，从而消除了限制 Pregel 等同样支持通用顶点程序的系统性能的主要瓶颈。我们在最多 256 台机器（共约 12000 个线程）的 CPU 集群上的实验表明：（1）Kimbap 中的 Louvain 聚类算法比同一算法最先进的经手工优化的实现平均快 4×；（2）对于两个系统都能表达的算法，Kimbap 达到或超过了最先进的分布式图分析系统。

## 英文关键词

distributed graph analytics ; vertex-centric programming ; node-property map ; Louvain algorithm ; sparse reductions

## 中文关键词

分布式图分析；以顶点为中心的编程；节点-属性映射；Louvain 算法；稀疏归约

[返回 Session 2C](index.md) · [ASPLOS 2024 主页](../index.md)