---
title: "Characterizing a Memory Allocator at Warehouse Scale"
description: "ASPLOS 2024 · Session 5C · 仓库级规模下的内存分配器刻画"
tags:
  - "ASPLOS2024"
  - "Datacenter"
  - "Warehouse-Scale Computing"
  - "Memory Allocator"
---

# Characterizing a Memory Allocator at Warehouse Scale

**中文标题：** 仓库级规模下的内存分配器刻画

**所属 Session：** [Session 5C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhuangzhuang Zhou, Vaibhav Gogte, Nilay Vaish, Chris Kennelly, Patrick Xia, Svilen Kanev, Tipp Moseley, Christina Delimitrou, Parthasarathy Ranganathan

**来源：** ASPLOS 2024 第 3 卷，pp. 192–206；[DOI](https://doi.org/10.1145/3620666.3651350)

## 英文摘要

Memory allocation constitutes a substantial component of warehouse-scale computation. Optimizing the memory allocator not only reduces the datacenter tax, but also improves application performance, leading to significant cost savings. We present the first comprehensive characterization study of TCMalloc, a memory allocator used by warehouse-scale applications in Google’s production fleet. Our characterization reveals a profound diversity in the memory allocation patterns, allocated object sizes and lifetimes, for large-scale datacenter workloads, as well as in their performance on heterogeneous hardware platforms. Based on these insights, we optimize TCMalloc for warehouse-scale environments. Specifically, we propose optimizations for each level of its cache hierarchy that include usage-based dynamic sizing of allocator caches, leveraging hardware topology to mitigate inter-core communication overhead, and improving allocation packing algorithms based on statistical data. We evaluate these design choices using benchmarks and fleet-wide A/B experiments in our production fleet, resulting in a 1.4% improvement in throughput and a 3.4% reduction in RAM usage for the entire fleet. For the applications with the highest memory allocation usage, we observe up to 8.1% and 6.3% improvement in throughput and memory usage respectively. At our scale, even a single percent CPU or memory improvement translates to significant savings in server costs.

## 中文摘要

内存分配构成了仓库级计算的相当大的组成部分。优化内存分配器不仅能降低数据中心税，还能提升应用性能，从而带来显著的成本节约。我们给出了首个针对 TCMalloc 的全面刻画研究，TCMalloc 是 Google 生产集群中仓库级应用所使用的内存分配器。我们的刻画揭示出，大规模数据中心负载在内存分配模式、分配对象的大小与生命周期方面具有极大的多样性，它们在不同异构硬件平台上的性能也同样多样。基于这些洞见，我们针对仓库级环境优化了 TCMalloc。具体而言，我们为其缓存层次结构的每一层提出了优化，包括基于使用情况的分配器缓存动态尺寸调整、利用硬件拓扑缓解核间通信开销，以及基于统计数据改进分配打包算法。我们使用基准测试与生产集群中全集群范围的 A/B 实验评估了这些设计选择，使整个集群的吞吐量提升 1.4%、RAM 使用量降低 3.4%。对于内存分配使用量最高的应用，我们观察到吞吐量与内存使用分别最多改善 8.1% 与 6.3%。在我们的规模下，即使 1% 的 CPU 或内存改进也能转化为可观的服务器成本节约。

## 英文关键词

Datacenter ; Warehouse-Scale Computing ; Memory Allocator ; Memory Management

## 中文关键词

数据中心；仓库级计算；内存分配器；内存管理

[返回 Session 5C](index.md) · [ASPLOS 2024 主页](../index.md)