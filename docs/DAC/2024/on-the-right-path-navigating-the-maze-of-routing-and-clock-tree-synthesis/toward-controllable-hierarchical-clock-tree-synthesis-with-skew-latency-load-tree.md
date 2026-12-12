---
title: "Toward Controllable Hierarchical Clock Tree Synthesis with Skew-Latency-Load Tree"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · 面向基于偏斜-延迟-负载树的可控层次化时钟树综合"
tags:
  - "DAC2024"
  - "chip design automation"
  - "clock tree synthesis"
  - "skew-latency-load tree"
---

# Toward Controllable Hierarchical Clock Tree Synthesis with Skew-Latency-Load Tree

**中文标题：** 面向基于偏斜-延迟-负载树的可控层次化时钟树综合

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Weiguo Li, Zhipeng Huang, Bei Yu, Wenxing Zhu, Xingquan Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a244；[DOI](https://doi.org/10.1145/3649329.3658243)

## 英文摘要

Clock tree synthesis (CTS) constructs an efficient clock tree, meeting design constraints and minimizing resource usage. It serves as a bridge between placement and routing, facilitating concurrent optimization of multiple design objectives. To construct a clock tree with lower latency and load capacitance while maintaining a specified skew constraint, we introduce skew-latency-load tree (SLLT) which combines the merits of bound skew tree and Steiner shallow-light tree, along with an analysis and demonstration of the boundaries of these two tree types. We propose a method for constructing SLLT, which significantly reduces both the maximum latency and load capacitance compared to previous methods while ensuring skew control. Combining this routing topology generation method, we introduce a hierarchical CTS framework, and it is constructed by integrating partition schemes and buffering optimization techniques. We validate our solution at 28nm process technology, demonstrating superior performance compared to the solutions of OpenROAD and advanced commercial tool. Our approach outperforms in all metrics (max latency, skew, buffer number, clock capacitance), achieving a significant reduction in latency of 29.45% compared to OpenROAD and 6.75% compared to the commercial tool.

## 中文摘要

时钟树综合（CTS）构建高效的时钟树，在满足设计约束的同时最小化资源使用。它充当布局与布线之间的桥梁，促进多个设计目标的并发优化。为构建具有更低延迟和负载电容、同时保持指定偏斜约束的时钟树，我们引入偏斜-延迟-负载树（SLLT），它结合了受限偏斜树与斯坦纳浅-轻树的优点，并对这两类树的边界进行了分析与论证。我们提出一种构建 SLLT 的方法，与以往方法相比，在确保偏斜控制的同时显著降低了最大延迟和负载电容。结合这一布线拓扑生成方法，我们引入一个层次化 CTS 框架，它通过整合划分方案与缓冲优化技术构建而成。我们在 28nm 工艺技术下验证了我们的方案，展示出优于 OpenROAD 及先进商业工具方案的性能。我们的方法在所有指标（最大延迟、偏斜、缓冲器数量、时钟电容）上均胜出，与 OpenROAD 相比延迟显著降低 29.45%，与商业工具相比降低 6.75%。

## 英文关键词

chip design automation ; clock tree synthesis ; skew-latency-load tree ; buffer optimization ; hierarchical CTS framework

## 中文关键词

芯片设计自动化；时钟树综合；偏斜-延迟-负载树；缓冲器优化；层次化 CTS 框架

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
