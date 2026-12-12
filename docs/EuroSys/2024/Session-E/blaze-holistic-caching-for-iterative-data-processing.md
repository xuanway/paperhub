---
title: "Blaze: Holistic Caching for Iterative Data Processing"
description: "EuroSys 2024 · Session E · Blaze：面向迭代数据处理的一体化缓存"
tags:
  - "EuroSys2024"
  - "Data Processing"
  - "Distributed Systems"
  - "Caching"
---

# Blaze: Holistic Caching for Iterative Data Processing

**中文标题：** Blaze：面向迭代数据处理的一体化缓存

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Won Wook SONG（FriendliAI）；Jeongyoon Eo（Seoul National University）；Taegeon Um（Samsung Research）；Myeongjae Jeon（UNIST）；Byung-Gon Chun（Seoul National University and FriendliAI）

**来源：** EuroSys 2024，pp. 370–386；[DOI](https://doi.org/10.1145/3627703.3629558)

## 英文摘要

Modern data processing workloads, such as machine learning and graph processing, involve iterative computations to converge generated models into higher accuracy. An effective caching mechanism is vital to expedite iterative computations since the intermediate data that needs to be stored in memory grows larger over iterations, often exceeding the memory capacity. However, existing systems handle intermediate data through separate operational layers (e.g., caching, eviction, and recovery), with each layer working independently in a greedy or cost-agnostic manner. These layers typically rely on user annotations and past access patterns, failing to make globally optimal decisions for the workload. To overcome these limitations, Blaze introduces a unified caching mechanism that integrates the separate operational layers. Blaze dynamically captures the workload structure and metrics using profiling and inductive regression, and automatically estimates the potential data caching efficiency associated with different operational decisions based on the profiled information. To achieve this goal, Blaze incorporates potential data recovery costs across stages into a single cost optimization function, which informs the optimal partition state and location. This approach reduces the significant disk I/O overheads caused by oversized partitions and the recomputation overheads for partitions with long lineages, while efficiently utilizing the constrained memory space. Our evaluations demonstrate that Blaze can accelerate end-to-end application completion time by 2.02-2.52× compared to recomputation-based MEM_ONLY Spark, and by 1.08-2.86× compared to checkpoint-based MEM+DISK Spark, while reducing the cache data stored on disk by 95% on average.

## 中文摘要

现代数据处理工作负载（例如机器学习与图处理）都涉及迭代计算，以便将生成的模型收敛到更高的精度。有效的缓存机制对于加速迭代计算至关重要，因为需要存放在内存中的中间数据会随着迭代的进行而不断增大，常常超出内存容量。然而，现有系统通过彼此分离的操作层（例如缓存、淘汰与恢复）来处理中间数据，每一层都以贪心或不计代价的方式独立工作。这些层通常依赖用户标注与过去的访问模式，无法为整个工作负载做出全局最优的决策。为克服这些局限，Blaze 引入了一种统一的缓存机制，将彼此分离的操作层整合起来。Blaze 利用剖析（profiling）与归纳回归动态地捕获工作负载的结构与指标，并基于剖析得到的信息，自动估计不同操作决策所对应的潜在数据缓存效率。为实现这一目标，Blaze 将跨阶段的潜在数据恢复代价纳入单一代价优化函数，由此确定最优的分区状态与分区位置。该方法减少了因分区过大而产生的显著磁盘 I/O 开销，也减少了血缘（lineage）较长的分区所带来的重计算开销，同时高效地利用了受限的内存空间。我们的评估表明，与基于重计算的 MEM_ONLY Spark 相比，Blaze 可将端到端应用的完成时间加速 2.02-2.52×；与基于检查点的 MEM+DISK Spark 相比可加速 1.08-2.86×，同时平均减少 95% 存放在磁盘上的缓存数据。

## 英文关键词

Data Processing; Distributed Systems; Caching

## 中文关键词

数据处理；分布式系统；缓存

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
