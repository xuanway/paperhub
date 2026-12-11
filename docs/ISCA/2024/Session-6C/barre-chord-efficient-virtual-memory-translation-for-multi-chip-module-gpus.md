---
title: "Barre Chord: Efficient Virtual Memory Translation for Multi-Chip-Module GPUs"
description: "ISCA 2024 · Session 6C · Barre Chord：面向多芯片模块 GPU 的高效虚拟内存转换"
tags:
  - "ISCA2024"
  - "GPU Architecture"
  - "Virtual Memory"
  - "Multi-Chip Module"
---

# Barre Chord: Efficient Virtual Memory Translation for Multi-Chip-Module GPUs

**中文标题：** Barre Chord：面向多芯片模块 GPU 的高效虚拟内存转换

**所属 Session：** [Session 6C](index.md) · [ISCA 2024](../index.md)

**作者：** Yuan Feng, Seonjin Na, Hyesoon Kim, Hyeran Jeon

**来源：** ISCA 2024，pp. 834–847；[DOI](https://doi.org/10.1109/ISCA59077.2024.00065)

## 英文摘要

With the advancement of processor packaging technology and the looming end of Moore's law, multi-chip-module (MCM) GPUs become a promising architecture to continue the performance scaling. However, due to the increasing concurrency, it is challenging to achieve scalable performance. In this study, we show that the limited parallelism in IOMMU is one of the critical bottlenecks and propose Barre Chord to fundamentally reduce the translation loads. By leveraging the unique GPU execution model and page mapping on MCM-GPUs, Barre translates virtual addresses in a unit of coalescing group. Once one page is translated, all the other pages within the same coalescing group can be translated with simple calculations without page table walks. Full Barre (F-Barre) further reduces translations by enabling intra-MCM translation through coalescing information sharing across GPU chiplets and contiguity-aware coalescing group expansion. With the combination of Barre and F-Barre, the Barre Chord outperforms state-of-the-art solutions by an average of 1.36× (2.09× with coalescing group expansion) with negligible area overhead (4.22% of a GPU L2 TLB).

## 中文摘要

随着处理器封装技术的进步以及摩尔定律终结的临近，多芯片模块（MCM）GPU 成为延续性能扩展的一种有前景的体系结构。然而，由于并发度不断增加，实现可扩展的性能具有挑战性。本研究指出，IOMMU 中并行性受限是关键瓶颈之一，并提出 Barre Chord 以从根本上减少转换负载。通过利用 MCM-GPU 上独特的 GPU 执行模型与页面映射方式，Barre 以合并组（coalescing group）为单位进行虚拟地址转换。一旦某个页面完成转换，同一合并组内的其他所有页面都可以通过简单计算完成转换，而无需进行页表遍历（page table walk）。完整版 Barre（F-Barre）通过跨 GPU 芯粒（chiplet）共享合并信息实现 MCM 内部转换，并结合连续性感知的合并组扩展（contiguity-aware coalescing group expansion），进一步减少转换次数。通过将 Barre 与 F-Barre 结合，Barre Chord 平均优于最先进方案 1.36×（启用合并组扩展时为 2.09×），且面积开销可忽略（为 GPU L2 TLB 的 4.22%）。

## 英文关键词

（原文未给出关键词）

## 中文关键词

多芯片模块 GPU；IOMMU；地址转换；合并组；L2 TLB

[返回 Session 6C](index.md) · [ISCA 2024 主页](../index.md)
