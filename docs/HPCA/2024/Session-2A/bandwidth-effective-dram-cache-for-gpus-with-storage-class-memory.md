---
title: "Bandwidth-Effective DRAM Cache for GPUs with Storage-Class Memory"
description: "HPCA 2024 · Accelerators & Memory Systems"
tags:
  - "HPCA2024"
  - "Accelerators & Memory Systems"
---

# Bandwidth-Effective DRAM Cache for GPUs with Storage-Class Memory

**作者：** Jeongmin Hong, Sungjun Cho, Geonwoo Park, Wonhyuk Yang（POSTECH）；Young-Ho Gong（Soongsil University）；Gwangsun Kim（POSTECH）

**会议：** HPCA 2024，pp. 139–155；[DOI](https://doi.org/10.1109/HPCA57654.2024.00021)

---

## 中文标题

面向采用存储级内存的 GPU 的带宽高效 DRAM 缓存

## 英文摘要

We propose overcoming the memory capacity limitation of GPUs with high-capacity Storage-Class Memory (SCM) and DRAM cache. By significantly increasing the memory capacity with SCM, the GPU can capture a larger fraction of the memory footprint than HBM for workloads that mandate memory oversubscription, resulting in substantial speedups. However, the DRAM cache needs to be carefully designed to address the latency and bandwidth limitations of the SCM while minimizing cost overhead and considering GPU's characteristics. Because the massive number of GPU threads can easily thrash the DRAM cache and degrade performance, we first propose an SCM-aware DRAM cache bypass policy for GPUs that considers the multi-dimensional characteristics of memory accesses by GPUs with SCM to bypass DRAM for data with low performance utility. In addition, to reduce DRAM cache probe traffic and increase effective DRAM BW with minimal cost overhead, we propose a Configurable Tag Cache (CTC) that repurposes part of the L2 cache to cache DRAM cacheline tags. The L2 capacity used for the CTC can be adjusted by users for adaptability. Furthermore, to minimize DRAM cache probe traffic from CTC misses, our Aggregated Metadata-In-Last-column (AMIL) DRAM cache organization co-locates all DRAM cacheline tags in a single column within a row. The AMIL also retains the full ECC protection, unlike prior DRAM cache implementation with Tag-And-Data (TAD) organization. Additionally, we propose SCM throttling to curtail power consumption and exploiting SCM's SLC/MLC modes to adapt to workload's memory footprint. While our techniques can be used for different DRAM and SCM devices, we focus on a Heterogeneous Memory Stack (HMS) organization that stacks SCM dies on top of DRAM dies for high performance. Compared to HBM, the HMS improves performance by up to 12.5× (2.9× overall) and reduces energy by up to 89.3% (48.1% overall). Compared to prior works, we reduce DRAM cache probe and SCM write traffic by 91–93% and 57–75%, respectively.

## 中文摘要

我们提出以高容量存储级内存（Storage-Class Memory，SCM）配合 DRAM 缓存，突破 GPU 的内存容量限制。借助 SCM 大幅提升内存容量，对于必须超额使用内存的工作负载，GPU 可比 HBM 容纳更大比例的内存足迹，从而获得显著加速。然而，DRAM 缓存必须精心设计，以应对 SCM 的时延与带宽局限，同时尽量降低成本开销并契合 GPU 的自身特性。由于 GPU 海量的线程极易冲刷 DRAM 缓存、拉低性能，我们首先提出面向 GPU 的 SCM 感知 DRAM 缓存旁路策略：该策略考虑 GPU 配合 SCM 时访存的多维特征，对性能收益低的数据绕过 DRAM。其次，为降低 DRAM 缓存的探测流量并以极小的成本开销提升有效 DRAM 带宽，我们提出可配置标签缓存（Configurable Tag Cache，CTC），复用部分 L2 缓存来缓存 DRAM 缓存行的标签；用于 CTC 的 L2 容量可由用户调整以增强适应性。进一步，为尽量减少由 CTC 缺失引起的 DRAM 缓存探测流量，我们提出"末列聚合元数据"（Aggregated Metadata-In-Last-column，AMIL）的 DRAM 缓存组织方式，将同一行内所有 DRAM 缓存行标签集中存放于单列。与以往采用"标签与数据"（Tag-And-Data，TAD）组织的 DRAM 缓存实现不同，AMIL 仍保留完整的 ECC 保护。此外，我们提出 SCM 限流以削减功耗，并利用 SCM 的 SLC/MLC 模式适配工作负载的内存足迹。尽管这些技术可用于不同的 DRAM 与 SCM 器件，我们聚焦于异构内存栈（Heterogeneous Memory Stack，HMS）组织——将 SCM 裸片堆叠在 DRAM 裸片之上以获得高性能。相比 HBM，HMS 最高提升性能 12.5×（整体 2.9×），最高降低能耗 89.3%（整体 48.1%）；相比既有工作，我们分别减少 DRAM 缓存探测流量与 SCM 写流量 91–93% 与 57–75%。

## 英文关键词

Graphics processing unit (GPU); Storage-Class Memory (SCM); DRAM cache; 3D-stacked memory; Cache bypassing

## 中文关键词

图形处理器；存储级内存；DRAM 缓存；三维堆叠内存；缓存旁路

[返回 Session 2A](index.md) · [HPCA 2024 主页](../index.md)
