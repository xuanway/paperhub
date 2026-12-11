---
title: "CPElide: Efficient Multi-Chiplet GPU Implicit Synchronization"
description: "MICRO 2024 · Session 5A · CPElide：多芯粒 GPU 的高效隐式同步"
tags:
  - "MICRO2024"
  - "GPGPU"
  - "Chiplets"
  - "Synchronization"
---

# CPElide: Efficient Multi-Chiplet GPU Implicit Synchronization

**中文标题：** CPElide：多芯粒 GPU 的高效隐式同步

**所属 Session：** [Session 5A](index.md) · [MICRO 2024](../index.md)

**作者：** Preyesh Dalmia, Rajesh Shashi Kumar, Matthew D. Sinclair

**来源：** MICRO 2024，pp. 700–717；[DOI](https://doi.org/10.1109/MICRO61859.2024.00058)

## 英文摘要

Chiplets are transforming computer system designs, allowing system designers to combine heterogeneous computing resources at unprecedented scales. Breaking larger, monolithic chips into smaller, connected chiplets helps performance continue scaling, avoids die size limitations, improves yield, and reduces design and integration costs. However, chiplet-based designs introduce an additional level of hierarchy, which causes indirection and non-uniformity. This clashes with typical heterogeneous systems: unlike CPU-based multi-chiplet systems, heterogeneous systems do not have significant OS support or complex coherence protocols to mitigate the impact of this indirection. Thus, exploiting locality across application phases is harder in multi-chiplet heterogeneous systems. We propose CPElide, which utilizes information already available in heterogeneous systems' embedded microprocessor (the command processor) to track inter-chiplet data dependencies and aggressively perform implicit synchronization only when necessary, instead of conservatively like the state-of-the-art HMG. Across 24 workloads CPElide improves average performance (13%, 19%), energy (14%, 11%), and network traffic (14%, 17%), respectively, over current approaches and HMG.

## 中文摘要

芯粒正在变革计算机系统设计，使系统设计者能够以前所未有的规模组合异构计算资源。将更大的单片芯片拆分为更小的互联芯粒，有助于性能持续扩展、规避裸片尺寸限制、提升良率并降低设计与集成成本。然而，基于芯粒的设计引入了额外的层次结构，从而造成间接性与非一致性。这与典型的异构系统形成冲突：不同于基于 CPU 的多芯粒系统，异构系统缺乏足够的操作系统支持或复杂的一致性协议来缓解这种间接性的影响。因此，在多芯粒异构系统中利用跨应用阶段的局部性更为困难。我们提出 CPElide，它利用异构系统中嵌入式微处理器（命令处理器）已有的信息来跟踪芯粒间的数据依赖，并在确有必要时才激进地执行隐式同步，而非像最先进的 HMG 那样保守处理。在 24 个工作负载上，CPElide 相比现有方法与 HMG，平均性能分别提升（13%，19%）、能耗分别改善（14%，11%）、网络流量分别减少（14%，17%）。

## 英文关键词

GPGPU; Chiplets; Synchronization; Coherence

## 中文关键词

GPGPU；芯粒；同步；一致性

[返回 Session 5A](index.md) · [MICRO 2024 主页](../index.md)
