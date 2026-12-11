---
title: "TMiner: A Vertex-Based Task Scheduling Architecture for Graph Pattern Mining"
description: "MICRO 2024 · Session 9B · TMiner：面向图模式挖掘的顶点任务调度架构"
tags:
  - "MICRO2024"
  - "Graph Pattern Mining"
  - "Near-Memory Computing"
  - "Task Scheduling"
---

# TMiner: A Vertex-Based Task Scheduling Architecture for Graph Pattern Mining

**中文标题：** TMiner：面向图模式挖掘的顶点任务调度架构

**所属 Session：** [Session 9B](index.md) · [MICRO 2024](../index.md)

**作者：** Zerun Li, Xiaoming Chen, Yinhe Han

**来源：** MICRO 2024，pp. 1295–1308；[DOI](https://doi.org/10.1109/MICRO61859.2024.00096)

## 英文摘要

Graph pattern mining discovers important patterns in graphs. It is both computation- and memory-intensive, characterized by numerous set operations and irregular memory access. Graph pattern mining inherently involves a large number of independent tasks, helping to alleviate its computational bottleneck through parallel processing. However, after exploiting parallelism, memory access will become the primary bottleneck. Existing parallelism strategies severely result in redundant and inefficient memory access, making the performance memory bounded. This paper proposes TMiner, a graph pattern mining architecture with optimized memory performance through a systematically designed software-hardware stack. TMiner fundamentally reduces redundant memory access of parallel graph pattern mining in three aspects. (1) TMiner leverages a task partitioning approach based on disjoint neighbor vertex set access, reducing redundant memory access between PEs. (2) TMiner utilizes the global neighbor vertex information to coalesce the access from different neighbor vertex subsets at compilation time, which not only reduces redundant memory access within a task but also improves the data locality. (3) TMiner adopts a data reuse-oriented task scheduling mechanism, which dynamically migrates and merges tasks with similar memory access patterns, reducing redundant memory access within a PE at runtime. A DIMM-based near-memory architecture that exploits the DRAM's internal bandwidth is elaborated for high-performance graph pattern mining, which incorporates the proposed memory access optimization techniques and an extended ISA. Compared with the state-of-the-art software and hardware baselines, TMiner significantly improves the performance.

## 中文摘要

图模式挖掘用于在图中发现重要模式。它既是计算密集型也是访存密集型，特征是大量集合运算与不规则的访存。图模式挖掘天然包含大量相互独立的任务，因而可通过并行处理缓解其计算瓶颈。然而在开发并行性之后，访存便会成为首要瓶颈。现有的并行策略会严重导致冗余且低效的访存，使性能受限于内存。本文提出 TMiner——一种通过系统化设计的软硬件栈来优化访存性能的图模式挖掘架构。TMiner 从三方面从根本上减少并行图模式挖掘中的冗余访存：（1）TMiner 采用基于不相交邻居顶点集合访问的任务划分方法，减少各处理单元（PE）之间的冗余访存；（2）TMiner 利用全局邻居顶点信息，在编译期合并来自不同邻居顶点子集的访问，既减少任务内部的冗余访存，又改善数据局部性；（3）TMiner 采用面向数据复用的任务调度机制，动态迁移并合并访存模式相近的任务，在运行时减少单个 PE 内部的冗余访存。文中还详细阐述了一种基于 DIMM 的近存架构，利用 DRAM 内部带宽实现高性能图模式挖掘，其中融合了所提访存优化技术与扩展指令集。与最先进的软件与硬件基线相比，TMiner 显著提升了性能。

## 英文关键词

graph pattern mining; near-memory computing; task scheduling

## 中文关键词

图模式挖掘；近存计算；任务调度

[返回 Session 9B](index.md) · [MICRO 2024 主页](../index.md)
