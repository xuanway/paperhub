---
title: "PIM-STM: Software Transactional Memory for Processing-In-Memory Systems"
description: "ASPLOS 2024 · Session 11D · PIM-STM：面向存内计算系统的软件事务内存"
tags:
  - "ASPLOS2024"
  - "Processing-in-Memory"
  - "Transactional memory"
  - "Concurrent Systems"
---

# PIM-STM: Software Transactional Memory for Processing-In-Memory Systems

**中文标题：** PIM-STM：面向存内计算系统的软件事务内存

**所属 Session：** [Session 11D](index.md) · [ASPLOS 2024](../index.md)

**作者：** André Lopes, Daniel Castro, Paolo Romano

**来源：** ASPLOS 2024 第 2 卷，pp. 897–911；[DOI](https://doi.org/10.1145/3620665.3640428)

## 英文摘要

Processing-In-Memory (PIM) is a novel approach that augments existing DRAM memory chips with lightweight logic. By allowing to offload computations to the PIM system, this architecture allows for circumventing the data-bottleneck problem that affects many modern workloads. This work tackles the problem of how to build efficient software implementations of the Transactional Memory (TM) abstraction by introducing PIM-STM, a library that provides a range of diverse TM implementations for UPMEM, the first commercial PIM system. Via an extensive study we assess the efficiency of alternative choices in the design space of TM algorithms on this emerging architecture. We further quantify the impact of using different memory tiers of the UPMEM system (having different trade-offs for what concerns latency vs capacity) to store the metadata used by different TM implementations. Finally, we assess the gains achievable in terms of performance and memory efficiency when using PIM-STM to accelerate TM applications originally conceived for conventional CPU-based systems.

## 中文摘要

存内计算（PIM）是一种新颖的方法，它为现有 DRAM 内存芯片增加轻量级逻辑。通过允许将计算卸载到 PIM 系统，该架构能够规避影响许多现代工作负载的数据瓶颈问题。本工作通过引入 PIM-STM 来解决如何构建事务内存（TM）抽象的高效软件实现这一问题；PIM-STM 是一个为 UPMEM（首个商用 PIM 系统）提供多种 TM 实现的库。通过一项广泛的研究，我们评估了在该新兴架构上 TM 算法设计空间中不同替代选择的效率。我们进一步量化了使用 UPMEM 系统的不同内存层级（在延迟与容量之间具有不同权衡）存储不同 TM 实现所用元数据的影响。最后，我们评估了在使用 PIM-STM 加速原本面向传统 CPU 系统设计的 TM 应用时，在性能与内存效率方面可获得的收益。

## 英文关键词

Processing-in-Memory ; Transactional memory ; Concurrent Systems ; Concurrency control

## 中文关键词

存内计算；事务内存；并发系统；并发控制

[返回 Session 11D](index.md) · [ASPLOS 2024 主页](../index.md)