---
title: "Compact and Efficient CAM Architecture through Combinatorial Encoding and Self- Terminating Searching for In-Memory-Searching Accelerator"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · 通过组合编码与自终止搜索实现面向存内搜索加速器的紧凑高效 CAM 架构"
tags:
  - "DAC2024"
  - "Content Addressable Memory"
  - "Combinatorial Encoding"
  - "Self-Terminating Searching"
---

# Compact and Efficient CAM Architecture through Combinatorial Encoding and Self- Terminating Searching for In-Memory-Searching Accelerator

**中文标题：** 通过组合编码与自终止搜索实现面向存内搜索加速器的紧凑高效 CAM 架构

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Weikai Xu, Jin Luo, Qianqian Huang, Ru Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a34；[DOI](https://doi.org/10.1145/3649329.3655666)

## 英文摘要

—Content addressable memory (CAM) has triggered a lot of attention for data-intensive applications due to highly parallel pattern searching capability. Most state-of-theart works focus on reducing hardware cost of CAM by exploiting various emerging non-volatile memory (NVM) technologies. However, the existing CAM designs still mainly follow the conventional encoding scheme which requires two complementary storage nodes and search signals for each bit of entry and query respectively, along with separate precharging and evaluation phases for bit-vector searching, limiting the further improvement of area- and energy-efficiency. In this work, a compact and efficient CAM architecture is proposed through two techniques: (1) a combinatorial encoding scheme for CAM by encoding entry/query states with permutations and combinations of multiple storage nodes as a group, which can significantly improve the encoding efficiency and thus greatly reduce the hardware implementation cost of CAM compared with conventional encoding scheme; (2) an one-step selfterminating searching scheme for CAM by detecting matching condition during precharging phase and terminating precharging once a match is detected, which can further reduce the search delay and energy. The experiments and evaluations of the proposed CAM architecture with co-optimization of combinatorial encoding and self-terminating searching are carried out based on ferroelectric FET (FeFET), which can reduce the area-energy-delay product (AEDP) by 1182× over the conventional CMOS-based CAM in data searching tasks, showing its great potential for area- and energy-efficient in-memory-searching accelerator.

## 中文摘要

内容可寻址存储器（CAM）因其高度并行的模式搜索能力，在数据密集型应用中引起了广泛关注。大多数最先进的工作侧重于通过利用各种新兴非易失性存储器（NVM）技术来降低 CAM 的硬件开销。然而，现有的 CAM 设计仍主要沿用传统编码方案，即对每个条目位与查询位分别需要两个互补的存储节点与搜索信号，并且位向量搜索需要分离的预充电与求值阶段，从而限制了面积效率与能效的进一步提升。在本工作中，通过两项技术提出一种紧凑且高效的 CAM 架构：（1）一种 CAM 组合编码方案，以多个存储节点为一个组，利用其排列与组合对条目/查询状态进行编码，该方案能够显著提升编码效率，从而相较传统编码方案大幅降低 CAM 的硬件实现开销；（2）一种 CAM 一步式自终止搜索方案，通过在预充电阶段检测匹配条件，并在检测到匹配后立即终止预充电，从而进一步降低搜索延迟与能耗。基于铁电 FET（FeFET），对所提出的、结合组合编码与自终止搜索协同优化的 CAM 架构进行了实验与评估，该架构在数据搜索任务中相较传统基于 CMOS 的 CAM 可将面积-能耗-延迟积（AEDP）降低 1182 倍，展现出其在面积与能效高效的存内搜索加速器方面的巨大潜力。

## 英文关键词

Content Addressable Memory ; Combinatorial Encoding ; Self-Terminating Searching ; Ferroelectric FET ; In-Memory Searching

## 中文关键词

内容可寻址存储器；组合编码；自终止搜索；铁电场效应晶体管；存内搜索

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
