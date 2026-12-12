---
title: "Design of Novel Analog Compute Paradigms with Ark"
description: "ASPLOS 2024 · Session 5B · 用 Ark 设计新颖的模拟计算范式"
tags:
  - "ASPLOS2024"
  - "analog computing"
  - "unconventional computing paradigms"
  - "hardware-algorithm co-design"
---

# Design of Novel Analog Compute Paradigms with Ark

**中文标题：** 用 Ark 设计新颖的模拟计算范式

**所属 Session：** [Session 5B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yu-Neng Wang, Glenn Cowan, Ulrich Rührmair, Sara Achour

**来源：** ASPLOS 2024 第 2 卷，pp. 269–286；[DOI](https://doi.org/10.1145/3620665.3640419)

## 英文摘要

Previous efforts on reconfigurable analog circuits mostly focused on specialized analog circuits, produced through careful co-design, or on highly reconfigurable, but relatively resource inefficient, accelerators that implement analog compute paradigms. This work deals with an intermediate point in the design space: specialized reconfigurable circuits for analog compute paradigms. This class of circuits requires new methodologies for performing co-design, as prior techniques are typically highly specialized to conventional circuit classes (e.g., filters, ADCs). In this context, we present Ark, a programming language for describing analog compute paradigms. Ark enables progressive incorporation of analog behaviors into computations, and deploys a validator and dynamical system compiler for verifying and simulating computations. We use Ark to codify the design space for three different exemplary circuit design problems, and demonstrate that Ark helps exploring design trade-offs and evaluating the impact of non-idealities to the computation.

## 中文摘要

此前关于可重构模拟电路的工作，大多聚焦于通过精心协同设计得到的专用模拟电路，或聚焦于实现模拟计算范式的高度可重构但相对资源效率较低的加速器。本工作处理的是设计空间中的一个中间点：面向模拟计算范式的专用可重构电路。这类电路需要新的协同设计方法，因为此前技术通常高度专用于传统电路类别（例如滤波器、ADC）。在此背景下，我们提出 Ark，一种用于描述模拟计算范式的编程语言。Ark 能够渐进地将模拟行为引入计算，并部署了验证器和动力系统编译器以用于验证与模拟计算。我们使用 Ark 为三个不同的示例电路设计问题编纂设计空间，并证明 Ark 有助于探索设计权衡并评估非理想性对计算的影响。

## 英文关键词

analog computing ; unconventional computing paradigms ; hardware-algorithm co-design

## 中文关键词

模拟计算；非传统计算范式；硬件-算法协同设计

[返回 Session 5B](index.md) · [ASPLOS 2024 主页](../index.md)