---
title: "CacheCraft: Enhancing GPU Performance under Memory Protection through Reconstructed Caching"
description: "MICRO 2024 · Session 3A · CacheCraft：通过重构缓存提升内存保护下的 GPU 性能"
tags:
  - "MICRO2024"
  - "GPU"
  - "Memory System"
  - "ECC"
---

# CacheCraft: Enhancing GPU Performance under Memory Protection through Reconstructed Caching

**中文标题：** CacheCraft：通过重构缓存提升内存保护下的 GPU 性能

**所属 Session：** [Session 3A](index.md) · [MICRO 2024](../index.md)

**作者：** Soyoung Park, Hojung Namkoong, Boyeol Choi, Michael B. Sullivan, Jungrae Kim

**来源：** MICRO 2024，pp. 324–337；[DOI](https://doi.org/10.1109/MICRO61859.2024.00032)

## 英文摘要

Contemporary GPUs use Error Correcting Codes (ECC) to protect against memory errors. GPUs with Graphics DDR (GDDR) utilize in-band ECC (a.k.a. inline ECC), which sequentially accesses data and redundancy to enable ECC functionality using non-ECC memory chips. However, the additional access reduces data throughput and can incur significant performance penalties for bandwidth-intensive applications. This paper introduces CacheCraft, a novel GPU micro-architecture engineered to address the inefficiencies of current in-band ECC protection. It reconfigures the traditional 128B cache line from four 32B sectors into four 30B sectors and one 8B sector. This adjustment creates a 2B space in each 32B memory chunk, designated for storing the redundancy of the sector data, thereby enabling a single memory access to deliver reliable data. Our evaluation shows that this single-access in-band ECC can significantly mitigate the bandwidth penalty of memory protection. While traditional in-band ECC increases memory access by 41.9% (peaking at 96.9%), CacheCraft reduces this extra bandwidth requirement to 21.9% (peaking at 28.2%). This significant reduction (47.8% on average and up to 89.4%) can substantially enhance the performance of memory-intensive applications by as much as 23.5%.

## 中文摘要

当代 GPU 使用纠错码（ECC）来防御内存错误。采用图形 DDR（GDDR）的 GPU 使用带内 ECC（in-band ECC，又称内联 ECC），它顺序访问数据与冗余，以便在使用非 ECC 内存芯片的情况下实现 ECC 功能。然而，这种额外访问会降低数据吞吐，并对带宽密集型应用造成显著的性能损失。本文提出 CacheCraft，一种新颖的 GPU 微架构，旨在解决当前带内 ECC 保护的效率问题。它将传统的 128B 缓存行由四个 32B 扇区重构为四个 30B 扇区加一个 8B 扇区。这一调整在每个 32B 内存块中腾出 2B 空间，用于存放扇区数据的冗余，从而使单次内存访问即可交付可靠数据。我们的评估表明，这种单次访问的带内 ECC 能够显著缓解内存保护的带宽代价。传统带内 ECC 使内存访问增加 41.9%（峰值 96.9%），而 CacheCraft 将这一额外带宽需求降至 21.9%（峰值 28.2%）。这一显著降低（平均 47.8%，最高 89.4%）可使访存密集型应用的性能提升多达 23.5%。

## 英文关键词

GPU; Memory System; Reliability; ECC; In-band ECC

## 中文关键词

GPU；内存系统；可靠性；纠错码；带内 ECC

[返回 Session 3A](index.md) · [MICRO 2024 主页](../index.md)
