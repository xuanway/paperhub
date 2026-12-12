---
title: "Optimal Transistor Folding and Placement for Synthesizing Standard Cells of Complementary FET Technology"
description: "DAC 2024 · SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield · 面向互补 FET 技术标准单元综合的最优晶体管折叠与布局"
tags:
  - "DAC2024"
  - "Complementary FET"
  - "standard cell synthesis"
  - "transistor folding"
---

# Optimal Transistor Folding and Placement for Synthesizing Standard Cells of Complementary FET Technology

**中文标题：** 面向互补 FET 技术标准单元综合的最优晶体管折叠与布局

**所属 Session：** [SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield](index.md) · [DAC 2024](../index.md)

**作者：** Suwan Kim, Taewhan Kim

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a126；[DOI](https://doi.org/10.1145/3649329.3658261)

## 英文摘要

As the VLSI technology continues to scale beyond 5nm, a strong demand on the continuing layout reduction of standard cells is required. However, the standard cells with conventional FinFET or nanosheet-FET structure are becoming much hard to meet this requirement due to the lateral P-FET and N-FET separation. It has been widely accepted that Complementary-FET (CFET) is a promising technology, which stacks P-FET on N-FET or vice versa, to achieve this objective. In comparison with synthesizing the conventional FET based standard cells, two prominent optimization tasks in CFET based multi-row cell synthesis that significantly affect the cell quality, in terms of area and routability, are (1) determining transistor folding shapes and (2) determining placement order of transistors with fully secured vertical i.e., 𝑧-directional routing space on the stacked FETs as well as buried power rail (BPR). In this work, we propose an optimal solution to the combined problem of tasks 1 and 2. Precisely, we develop a search tree-based area-optimal method of transistor folding and placement, in which we accelerate the cost computation of partial solutions by formulating it into dynamic programming while performing a strict feasibility checking of securing in-cell vertical routing space of partial solutions by formulating and solving it into an instance of network flow problem. In the meantime, through experiment with benchmark circuits, it is shown that the CFET cells produced by our cell synthesizer are 5% smaller in size on average even with 38% shorter total metal length and 70% less use of metal2 for in-cell routing over the cells produced by the recent state-of-the-art CFET cell generator.

## 中文摘要

随着 VLSI 技术持续微缩至 5nm 以下，对标准单元版图持续缩小的需求十分强烈。然而，采用传统 FinFET 或纳米片 FET（nanosheet-FET）结构的标准单元由于侧向的 P-FET 与 N-FET 分离，越来越难以满足这一要求。人们已广泛认可互补 FET（Complementary-FET，CFET）是一项有前景的技术，它通过将 P-FET 堆叠在 N-FET 之上（或反之）来实现这一目标。与综合传统基于 FET 的标准单元相比，基于 CFET 的多行单元综合中有两项显著影响单元质量（就面积与可布线性的角度而言）的重要优化任务：（1）确定晶体管折叠形状；（2）确定晶体管的布局顺序，并在堆叠 FET 以及埋入式电源轨（buried power rail，BPR）上充分保障垂直方向（即 𝑧 方向）的布线空间。在本工作中，我们针对任务 1 与任务 2 的组合问题提出了一种最优解。具体而言，我们开发了一种基于搜索树的面积最优晶体管折叠与布局方法，其中我们将部分解的开销计算转化为动态规划以加速计算，同时将保障部分解单元内垂直布线空间的严格可行性检查建模并求解为一个网络流问题。与此同时，通过对基准电路的实验表明，与近期最先进的 CFET 单元生成器所生成的单元相比，我们的单元综合器生成的 CFET 单元平均尺寸小 5%，总金属长度缩短 38%，单元内布线对 metal2 的使用减少 70%。

## 英文关键词

Complementary FET ; standard cell synthesis ; transistor folding ; transistor placement ; buried power rail

## 中文关键词

互补 FET；标准单元综合；晶体管折叠；晶体管布局；埋入式电源轨

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
