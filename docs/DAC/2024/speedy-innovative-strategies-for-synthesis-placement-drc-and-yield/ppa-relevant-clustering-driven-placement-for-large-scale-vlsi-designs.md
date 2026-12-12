---
title: "PPA-Relevant Clustering-Driven Placement for Large-Scale VLSI Designs"
description: "DAC 2024 · SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield · 面向大规模 VLSI 设计的 PPA 相关聚类驱动布局"
tags:
  - "DAC2024"
  - "clustered placement"
  - "PPA optimization"
  - "machine learning acceleration"
---

# PPA-Relevant Clustering-Driven Placement for Large-Scale VLSI Designs

**中文标题：** 面向大规模 VLSI 设计的 PPA 相关聚类驱动布局

**所属 Session：** [SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield](index.md) · [DAC 2024](../index.md)

**作者：** Andrew Kahng, Seokhyeong Kang, Sayak Kundu, Kyungjun Min, Seonghyeon Park, Bodhisatta Pramanik

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a330；[DOI](https://doi.org/10.1145/3649329.3655991)

## 英文摘要

Today's place-and-route (P&R) flows are increasingly challenged by complexity and scale of modern designs. Often, heuristics must trade off between turnaround time and quality of PPA outcomes. This paper presents a clustered placement methodology that improves both turnaround time and final-routed solution quality. Our PPA-aware clustering considers timing, power and logical hierarchy during netlist clustering, effectively reducing problem size and accelerating global placement runtime while improving post-route PPA metrics. Additionally, our machine learning (ML)-accelerated virtualized P&R methodology predicts the best cluster shapes (i.e., aspect ratios and utilizations) to use in P&R of the clustered netlist. With the open-source OpenROAD tool, our methods achieve up to 47% (average: 36%) global placement runtime improvement with similar half-perimeter wirelength (HPWL) and 90% (29%) improvement in post-route total negative slack (TNS). With the commercial Cadence Innovus tool, our methods achieve up to 3.92% (1%) improvement in power and 99% (49%) improvement in TNS.

## 中文摘要

如今，布局布线（place-and-route，P&R）流程日益受到现代设计复杂性与规模的挑战。通常，启发式方法必须在周转时间与 PPA 结果质量之间做出权衡。本文提出了一种聚类布局方法，可同时改善周转时间与最终布线解的质量。我们的 PPA 感知聚类在网表聚类过程中考虑时序、功耗与逻辑层次结构，有效减小问题规模并加速全局布局运行时间，同时改善布线后的 PPA 指标。此外，我们提出了机器学习（machine learning，ML）加速的虚拟化 P&R 方法，用于预测在聚类网表的 P&R 中应使用的最佳簇形状（即宽高比与利用率）。使用开源 OpenROAD 工具，我们的方法实现了最高 47%（平均 36%）的全局布局运行时间改善，半周长线长（half-perimeter wirelength，HPWL）相近，同时布线后总负松弛（total negative slack，TNS）改善达 90%（平均 29%）。使用商业 Cadence Innovus 工具，我们的方法实现了最高 3.92%（平均 1%）的功耗改善与 99%（平均 49%）的 TNS 改善。

## 英文关键词

clustered placement ; PPA optimization ; machine learning acceleration ; netlist clustering ; total negative slack

## 中文关键词

聚类布局；PPA 优化；机器学习加速；网表聚类；总负松弛

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
