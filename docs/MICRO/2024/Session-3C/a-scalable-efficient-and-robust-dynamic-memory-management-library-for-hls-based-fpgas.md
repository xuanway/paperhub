---
title: "A Scalable, Efficient, and Robust Dynamic Memory Management Library for HLS-based FPGAs"
description: "MICRO 2024 · Session 3C · GraDMM：面向 HLS FPGA 的可扩展高效鲁棒动态内存管理库"
tags:
  - "MICRO2024"
  - "High-Level Synthesis"
  - "Dynamic Memory Management"
  - "FPGA"
---

# A Scalable, Efficient, and Robust Dynamic Memory Management Library for HLS-based FPGAs

**中文标题：** GraDMM：面向 HLS FPGA 的可扩展高效鲁棒动态内存管理库

**所属 Session：** [Session 3C](index.md) · [MICRO 2024](../index.md)

**作者：** Qinggang Wang, Long Zheng, Zhaozeng An, Shuyi Xiong, Runze Wang, Yu Huang, Pengcheng Yao, Xiaofei Liao, Hai Jin, Jingling Xue

**来源：** MICRO 2024，pp. 437–450；[DOI](https://doi.org/10.1109/MICRO61859.2024.00040)

## 英文摘要

Nowadays, high-level synthesis (HLS) has gained prominence for FPGA-based architecture prototyping, enhancing productivity significantly. Despite this advancement, HLS tools are impeded by a critical drawback: they lack support for dynamic memory management (DMM), leading to static memory allocation and suboptimal use of memory resources. In response, numerous efforts have been made to develop DMM solutions compatible with HLS. However, our analysis indicates that existing solutions fail to concurrently meet the desired trifecta of scalability (efficient management of memory of any size), efficiency (minimal latency in memory (de-)allocation), and robustness (low allocation failure rates). This limitation hampers their applicability in real-world scenarios. In this paper, we introduce GraDMM, a "three-birds-one-stone" solution that comprehensively enhances the scalability, efficiency, and robustness of DMM. The key insight is to formulate memory (de-)allocation as graph analytics and leverage sophisticated FPGA-based graph processing techniques. To achieve scalability, GraDMM specializes a simplified pipeline that significantly suppresses resource utilization expansion caused by managed memory scaling. This is crucial for managing arbitrarily sized memory on resource-limited FPGA platforms. For efficiency, GraDMM implements a data-centric concurrent traversal scheme and a shortcut-assisted fast traversal policy to accelerate (de-)allocation-guided graph traversal, reducing memory (de-)allocation latency. To enhance robustness, GraDMM incorporates an adaptive memory defragmenter that defragments managed memory to minimize fragmentation-induced allocation failures. GraDMM is encapsulated as a library, providing high-level interfaces for users and ensuring synthesizability with Vivado HLS. Experimental results demonstrate that GraDMM outperforms three state-of-the-art HLS-compatible DMM solutions by significant margins: 56.71%--85.59% in resource consumption savings, 78.94%--99.99% in (de-)allocation latency improvement, and 10.71%--65.75% in allocation failure reduction.

## 中文摘要

如今，高层次综合（HLS）在基于 FPGA 的架构原型设计中日益重要，显著提升了生产力。尽管取得这些进展，HLS 工具仍受一个关键缺陷制约：缺乏对动态内存管理（DMM）的支持，导致只能进行静态内存分配、内存资源利用欠佳。为此，已有大量工作致力于开发与 HLS 兼容的 DMM 方案。然而我们的分析表明，现有方案无法同时满足理想的三重目标：可扩展性（对任意大小内存的高效管理）、效率（内存分配/释放的低时延）与鲁棒性（低分配失败率）。这一局限妨碍了它们在真实场景中的适用性。本文提出 GraDMM，一个“一石三鸟”的方案，全面提升 DMM 的可扩展性、效率与鲁棒性。其关键洞见在于将内存分配/释放表述为图分析问题，并利用成熟的基于 FPGA 的图处理技术。为达成可扩展性，GraDMM 专门设计了一条简化流水线，显著抑制因受管内存规模扩大而导致的资源占用膨胀，这对于在资源受限的 FPGA 平台上管理任意大小的内存至关重要。为提升效率，GraDMM 实现了以数据为中心的并发遍历方案与快捷辅助的快速遍历策略，以加速由分配/释放引导的图遍历，从而降低内存分配/释放时延。为增强鲁棒性，GraDMM 引入自适应内存碎片整理器，对受管内存进行碎片整理以尽量减少碎片导致的分配失败。GraDMM 被封装为一个库，为用户提供高层接口，并保证可被 Vivado HLS 综合。实验结果表明，GraDMM 在多项指标上显著优于三个最先进的 HLS 兼容 DMM 方案：资源消耗节省 56.71%–85.59%，分配/释放时延改善 78.94%–99.99%，分配失败减少 10.71%–65.75%。

## 英文关键词

HLS; dynamic memory management; FPGA

## 中文关键词

高层次综合；动态内存管理；FPGA

[返回 Session 3C](index.md) · [MICRO 2024 主页](../index.md)
