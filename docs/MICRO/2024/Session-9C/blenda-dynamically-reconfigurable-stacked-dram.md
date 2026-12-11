---
title: "Blenda: Dynamically-Reconfigurable Stacked DRAM"
description: "MICRO 2024 · Session 9C · Blenda：动态可重构的堆叠 DRAM"
tags:
  - "MICRO2024"
  - "Die-Stacked DRAM"
  - "Hybrid Memory Systems"
  - "DRAM Cache"
---

# Blenda: Dynamically-Reconfigurable Stacked DRAM

**中文标题：** Blenda：动态可重构的堆叠 DRAM

**所属 Session：** [Session 9C](index.md) · [MICRO 2024](../index.md)

**作者：** Mohammad Bakhshalipour, Hamidreza Zare, Farid Samandi, Fatemeh Golshan, Pejman Lotfi-Kamran, Hamid Sarbazi-Azad

**来源：** MICRO 2024，pp. 1323–1337；[DOI](https://doi.org/10.1109/MICRO61859.2024.00098)

## 英文摘要

This paper proposes Blenda, a dynamically-partitioned memory-cache blend architecture for giga-scale die-stacked DRAMs. Blenda architects the stacked DRAM partly as memory and partly as cache, and dynamically adjusts each part's size to workloads' demands. The memory part hosts hot data objects and serves requests to them efficiently (i.e., without metadata overheads). The cache part captures transient data and filters requests to bandwidth-limited off-chip DRAM. Blenda provides three key contributions: (i) Blenda partitions stacked DRAM's capacity in a workload-aware manner: different workloads enjoy different memory-cache configurations. (ii) Blenda is reactive: the configuration is adjusted to workloads' phases dynamically and application-transparently: no reboot or user involvement are needed. (iii) Blenda gracefully transitions among configurations: no data invalidation is required upon most reconfigurations. We simulate 15 diverse big-data workloads running on a state-of-the-art processor and show that Blenda outperforms the best-performing prior architecture by 34%. Blenda's total storage overhead is less than 100 bytes per core.

## 中文摘要

本文提出 Blenda——一种面向千兆级堆叠（die-stacked）DRAM 的动态分区内存—缓存混合架构。Blenda 将堆叠 DRAM 一部分用作内存、一部分用作缓存，并动态调整两部分各自的容量以契合工作负载需求。内存部分存放热数据对象并高效地服务对这些对象的请求（即无元数据开销）；缓存部分捕获瞬时数据并过滤发往带宽受限的片外 DRAM 的请求。Blenda 有三项关键贡献：（i）以工作负载感知的方式划分堆叠 DRAM 容量——不同工作负载享有不同的内存—缓存配置；（ii）具有反应性——配置以动态且对应用透明的方式随工作负载各阶段调整，无需重启或用户介入；（iii）在多种配置之间平滑迁移——大多数重构无需使数据失效。我们模拟了运行在最先进处理器上的 15 个多样化大数据工作负载，结果表明 Blenda 相比表现最佳的既有架构优 34%。Blenda 的总存储开销低于每核 100 字节。

## 英文关键词

Die-Stacked DRAM; In-Package DRAM; Hybrid Memory Systems; DRAM Cache; HBM; 3D Integration

## 中文关键词

堆叠 DRAM；封装内 DRAM；混合内存系统；DRAM 缓存；HBM；三维集成

[返回 Session 9C](index.md) · [MICRO 2024 主页](../index.md)
