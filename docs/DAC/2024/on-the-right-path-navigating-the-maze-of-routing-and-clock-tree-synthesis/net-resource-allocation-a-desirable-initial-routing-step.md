---
title: "Net Resource Allocation: A Desirable Initial Routing Step"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · 线网资源分配：一个理想的初始布线步骤"
tags:
  - "DAC2024"
  - "Net resource allocation"
  - "global routing"
  - "detailed routing"
---

# Net Resource Allocation: A Desirable Initial Routing Step

**中文标题：** 线网资源分配：一个理想的初始布线步骤

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Zhisheng Zeng, Jikang Liu, Zhipeng Huang, Ye Cai, Biwei Xie, Yungang Bao, Xingquan Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a234；[DOI](https://doi.org/10.1145/3649329.3658463)

## 英文摘要

In modern IC design, routing significantly impacts chip performance, power, area, and design iteration count. Critical challenges in routing include generating a rectilinear Steiner minimum tree (RSMT) for each net and handling routing resources among nets. Due to limited resources and net order, congestion is inevitable in VLSI circuit routing. Most competitive routers address congestion after routing without prior net guidance, leading to difficulty in managing resources among nets. We suggest introducing a net resource allocation step to tackle routing and congestion as a potentially desirable initial routing stage. Firstly, we introduce the net region probability density (NRPD) concept to achieve suitable net resource allocation. Using a prior NRPD, we model the resource allocation problem as linear programming (LP). We solve the LP problem and obtain a posterior NRPD for each net on each grid. Based on the posterior NRPD and congestion map, we introduce a cost scheme to guide net routing. This cost scheme supports a weighted RSMT construction technique for better topological solutions. We propose an iterative method for global routing and track assignment, improving detailed routing quality and optimizing design rule violations. Experimental results show the effectiveness of net resource allocation and demonstrate the superior performance of our router over OpenROAD's router across multiple metrics.

## 中文摘要

在现代 IC 设计中，布线显著影响芯片的性能、功耗、面积以及设计迭代次数。布线中的关键挑战包括为每条线网生成直角斯坦纳最小树（RSMT），以及在多条线网之间处理布线资源。由于资源有限和线网顺序的影响，拥塞在 VLSI 电路布线中不可避免。大多数有竞争力的布线器在布线之后才处理拥塞，缺乏事先的线网引导，导致难以在多条线网之间管理资源。我们建议引入一个线网资源分配步骤，作为一个可能理想的初始布线阶段来处理布线与拥塞问题。首先，我们引入线网区域概率密度（NRPD）概念，以实现合适的线网资源分配。利用先验 NRPD，我们将资源分配问题建模为线性规划（LP）。我们求解该 LP 问题，得到每条线网在每个网格上的后验 NRPD。基于后验 NRPD 和拥塞图，我们引入一种代价方案来引导线网布线。该代价方案支持一种加权 RSMT 构建技术，以获得更好的拓扑解。我们提出一种全局布线与轨道分配的迭代方法，提升详细布线质量并优化设计规则违例。实验结果表明了线网资源分配的有效性，并展示了我们的布线器在多个指标上优于 OpenROAD 的布线器。

## 英文关键词

Net resource allocation ; global routing ; detailed routing ; linear programming ; rectilinear Steiner tree

## 中文关键词

线网资源分配；全局布线；详细布线；线性规划；直角斯坦纳树

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
