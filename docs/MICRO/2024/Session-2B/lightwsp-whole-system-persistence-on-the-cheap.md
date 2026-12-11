---
title: "LightWSP: Whole-System Persistence on the Cheap"
description: "MICRO 2024 · Session 2B · LightWSP：低开销的全系统持久化"
tags:
  - "MICRO2024"
  - "Persistent Memory"
  - "Non-Volatile Memory"
  - "Compiler-Architecture Co-Design"
---

# LightWSP: Whole-System Persistence on the Cheap

**中文标题：** LightWSP：低开销的全系统持久化

**所属 Session：** [Session 2B](index.md) · [MICRO 2024](../index.md)

**作者：** Yuchen Zhou, Jianping Zeng, Changhee Jung

**来源：** MICRO 2024，pp. 215–230；[DOI](https://doi.org/10.1109/MICRO61859.2024.00025)

## 英文摘要

Whole-system persistence (WSP) has recently attracted more interest thanks to its transparency and performance benefits over partial-system persistence where users are not only burdened by complex persistent programming but also incapable of using DRAM as LLC. Nevertheless, existing WSP work either introduces high hardware cost or causes non-trivial performance overhead. To this end, this paper presents LightWSP, a compiler/architecture co-design scheme that can achieve WSP in a lightweight yet performant manner. LightWSP compiler partitions programs into a series of recoverable regions (epochs) with their live-out registers checkpointed, while LightWSP hardware persists the stores of the regions—whose boundary serves as a power failure recovery point—enforcing crash consistency; LightWSP leverages the battery-backed write pending queue (WPQ) of a memory controller as a redo buffer, i.e., all stores are first buffered in WPQ and then persisted together in non-volatile memory (NVM) at each region end. In this way, no matter when power failure happens, NVM is never corrupted by the stores of the power-interrupted region, facilitating correct recovery. In particular, LightWSP supports multiple memory controllers on the cheap without costly speculation/misspeculation handling mechanisms used by prior work. The experimental results with 38 applications show that LightWSP incurs only an average of 9.0% run-time overhead. This is on par with the state-of-the-art work, that complicates the core microarchitecture significantly with its intrusive design for memory controller speculation, yet the hardware cost of LightWSP is near zero (0.5B per core).

## 中文摘要

全系统持久化（WSP）近期受到更多关注，因为相比部分系统持久化，它更加透明且在性能上更有优势——后者不仅让用户背负复杂的持久化编程负担，也无法将 DRAM 用作末级缓存。然而，现有的 WSP 工作或引入高昂的硬件成本，或造成不可忽视的性能开销。为此，本文提出 LightWSP，一种编译器/架构协同设计方案，能够以轻量而高效的方式实现 WSP。LightWSP 编译器将程序划分为一系列可恢复区域（epoch），并对各区域的活跃出口寄存器做检查点保存；LightWSP 硬件则负责持久化这些区域的存储操作——区域边界即作为掉电恢复点——以强制保证崩溃一致性。LightWSP 将内存控制器的电池后备写待处理队列（write pending queue，WPQ）用作重做缓冲区，即所有存储先缓存于 WPQ，随后在每个区域结束时一并持久化到非易失内存（NVM）。如此，无论掉电何时发生，NVM 都不会被掉电中断区域的存储所破坏，从而便于正确恢复。特别地，LightWSP 以低成本支持多个内存控制器，无需先前工作所使用的昂贵推测/误推测处理机制。在 38 个应用上的实验结果表明，LightWSP 仅带来平均 9.0% 的运行时开销，与最先进工作相当；后者为内存控制器推测采用了侵入式设计，使核心微架构显著复杂化，而 LightWSP 的硬件成本几乎为零（每核 0.5B）。

## 英文关键词

whole-system persistence; write pending queue; non-volatile memory; compiler/architecture co-design

## 中文关键词

全系统持久化；写待处理队列；非易失内存；编译器/架构协同设计

[返回 Session 2B](index.md) · [MICRO 2024 主页](../index.md)
