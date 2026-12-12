---
title: "Redistribution Layer Routing with Dynamic Via Insertion Under Irregular Via Structures"
description: "DAC 2024 · Silicon Stairways: Climbing the Layers of 3D IC Innovation · 不规则过孔结构下的动态过孔插入再分布层布线"
tags:
  - "DAC2024"
  - "Heterogeneous integration"
  - "Redistribution layer routing"
  - "X-architecture routing"
---

# Redistribution Layer Routing with Dynamic Via Insertion Under Irregular Via Structures

**中文标题：** 不规则过孔结构下的动态过孔插入再分布层布线

**所属 Session：** [Silicon Stairways: Climbing the Layers of 3D IC Innovation](index.md) · [DAC 2024](../index.md)

**作者：** Je-Wei Chuang, Zong-Han Wu, Bo-Ying Huang, Yao-Wen Chang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a141；[DOI](https://doi.org/10.1145/3649329.3657371)

## 英文摘要

In modern advanced packaging, redistribution layers (RDLs) are often used for signal transmission among chips, and vias are used for communication among different layers. Most existing RDL routers perform via planning before routing. However, since vias can be placed at arbitrary locations under the irregular via structure, via planning limits the solution space and reduces layout flexibility. This paper proposes a new flow with a novel routing graph model for 90- and 135-degree routing, which allows dynamic via insertion during routing. The proposed algorithm enlarges the solution space by providing more choices during path-finding, achieving higher routing quality. The experimental results based on commonly used benchmark suites show that our router achieves over 10% better wirelength with over 29X speedup over the state-of-the-art work and even achieves 0.4% better wirelength with 55X speedup over the state-of-the-art anyangle router.

## 中文摘要

在现代先进封装中，再分布层（redistribution layer，RDL）常用于芯片之间的信号传输，而过孔（via）则用于不同层之间的通信。大多数现有的 RDL 布线器在布线之前进行过孔规划。然而，由于在不规则过孔结构下过孔可以放置在任意位置，过孔规划会限制解空间并降低布局灵活性。本文提出了一种新的流程，配合一种面向 90 度和 135 度布线的新型布线图模型，允许在布线过程中动态插入过孔。所提算法通过在寻路过程中提供更多选择来扩大解空间，从而实现更高的布线质量。基于常用基准测试套件的实验结果表明，与最先进的工作相比，我们的布线器在导线长度上优化超过 10%，同时加速超过 29 倍；与最先进的任意角度布线器相比，甚至在导线长度上优于其 0.4%，并实现 55 倍的加速。

## 英文关键词

Heterogeneous integration ; Redistribution layer routing ; X-architecture routing ; dynamic via insertion ; irregular via structure

## 中文关键词

异质集成；再分布层布线；X 架构布线；动态过孔插入；不规则过孔结构

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
