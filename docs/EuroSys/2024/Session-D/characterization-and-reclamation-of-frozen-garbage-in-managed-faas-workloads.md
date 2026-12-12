---
title: "Characterization and Reclamation of Frozen Garbage in Managed FaaS Workloads"
description: "EuroSys 2024 · Session D · 托管型 FaaS 负载中冻结垃圾的刻画与回收"
tags:
  - "EuroSys2024"
  - "Language Runtime"
  - "Function-as-a-Service"
  - "Garbage Collection"
---

# Characterization and Reclamation of Frozen Garbage in Managed FaaS Workloads

**中文标题：** 托管型 FaaS 负载中冻结垃圾的刻画与回收

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Ziming Zhao, Mingyu Wu, Haibo Chen, Binyu Zang（Shanghai Jiao Tong University）

**来源：** EuroSys 2024，pp. 281–297；[DOI](https://doi.org/10.1145/3627703.3629579)

## 英文摘要

FaaS (function-as-a-service) is becoming a popular workload in cloud environments due to its virtues such as auto-scaling and pay-as-you-go. High-level languages like JavaScript and Java are commonly used in FaaS for programmability, but their managed runtimes complicate memory management in the cloud. This paper first observes the issue of frozen garbage, which is caused by freezing cached function instances where their threads have been paused but the unused memory (e.g., garbage) is not reclaimed due to the semantic gap between FaaS and the managed runtime. This paper presents the first character ization of the negative effects induced by frozen garbage with various functions, which uncovers that it can occupy more than half of FaaS instances' memory resources on average. To this end, this paper proposes Desiccant, a freeze-aware memory manager for managed workloads in FaaS, which reclaims idle memory resources consumed by frozen garbage from managed runtime instances and thus notably improves memory efficiency. The evaluation on various FaaS workloads shows that Desiccant can reduce FaaS functions' peak memory consumption by up to 6.72×. Such saved memory consumption allows caching more FaaS instances to reduce the frequency of cold boots (creating instances before function execution) and p99 latency by up to 4.49× and 37.5%, respectively.

## 中文摘要

FaaS（函数即服务）凭借自动伸缩与按量付费等优点，正成为云环境中广受欢迎的工作负载。JavaScript 与 Java 等高级语言因可编程性强而常用于 FaaS，但其托管运行时使云端内存管理变得复杂。本文首次观察到「冻结垃圾」（frozen garbage）问题：当缓存的函数实例被冻结时，其线程已被暂停，但未使用的内存（如垃圾）因 FaaS 与托管运行时之间的语义鸿沟而未被回收。本文首次刻画了冻结垃圾在各类函数下造成的负面影响，揭示出它平均可占据 FaaS 实例内存资源的一半以上。为此，本文提出 Desiccant：一个面向 FaaS 托管负载的冻结感知内存管理器，可从托管运行时实例中回收被冻结垃圾占用的空闲内存资源，从而显著提升内存效率。在多种 FaaS 负载上的评估表明，Desiccant 可将 FaaS 函数的峰值内存消耗降低最多 6.72×。如此节省的内存可用于缓存更多 FaaS 实例，从而分别将冷启动（在函数执行前创建实例）频率与 p99 时延降低最多 4.49× 与 37.5%。

## 英文关键词

Language Runtime; Function-as-a-Service; Garbage Collection

## 中文关键词

语言运行时；函数即服务；垃圾回收

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
