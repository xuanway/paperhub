---
title: "ORIANNA: An Accelerator Generation Framework for Optimization-based Robotic Applications"
description: "ASPLOS 2024 · Session 9A · ORIANNA：面向基于优化的机器人应用的加速器生成框架"
tags:
  - "ASPLOS2024"
  - "accelerator generation"
  - "factor graph"
  - "robotic applications"
---

# ORIANNA: An Accelerator Generation Framework for Optimization-based Robotic Applications

**中文标题：** ORIANNA：面向基于优化的机器人应用的加速器生成框架

**所属 Session：** [Session 9A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuhui Hao, Yiming Gan, Bo Yu, Qiang Liu, Yinhe Han, Zishen Wan, Shaoshan Liu

**来源：** ASPLOS 2024 第 2 卷，pp. 813–829；[DOI](https://doi.org/10.1145/3620665.3640379)

## 英文摘要

Despite extensive efforts, existing approaches to design accelerators for optimization-based robotic applications have limitations. Some approaches focus on accelerating general matrix operations, but they fail to fully exploit the specific sparse structure commonly found in many robotic algorithms. On the other hand, certain methods require manual design of dedicated accelerators, resulting in inefficiencies and significant non-recurring engineering (NRE) costs. The Orianna framework represents a significant advancement as it overcomes the limitations of existing approaches and provides a solution to generate accelerators for robotic applications that integrate multiple optimization-based algorithms. The framework leverages a common abstraction factor graph to overcome these challenges. Application designers can easily define their objectives and constraints using the Orianna software framework. The Orianna compiler then translates the high-level code into basic matrix operations and executes them in an out-of-order manner on the generated accelerator. We demonstrate its effectiveness by implementing a real FPGA-based prototype. Orianna accelerators achieve a 6.5× performance improvement and a 15.1× energy reduction compared to an advanced Intel CPU. Furthermore, Orianna achieves comparable performance to state-of-the-art dedicated accelerators while utilizing only 36.1% of hardware resources.

## 中文摘要

尽管已有大量努力，现有的为基于优化的机器人应用设计加速器的方法仍存在局限。一些方法专注于加速通用矩阵运算，但未能充分利用许多机器人算法中常见的特定稀疏结构。另一方面，某些方法需要人工设计专用加速器，导致效率低下和显著的非重复性工程（NRE）成本。Orianna 框架是一项重大进展，它克服了现有方法的局限，并提供了一种为集成多种基于优化算法的机器人应用生成加速器的解决方案。该框架利用一种公共抽象——因子图来克服这些挑战。应用设计者可以使用 Orianna 软件框架轻松定义其目标和约束。Orianna 编译器随后将高层代码翻译为基本矩阵运算，并在生成的加速器上以乱序方式执行它们。我们通过实现一个真实的基于 FPGA 的原型来证明其有效性。与先进的 Intel CPU 相比，Orianna 加速器实现了 6.5× 的性能提升和 15.1× 的能量降低。此外，Orianna 在仅使用 36.1% 硬件资源的情况下，达到了与最先进专用加速器相当的性能。

## 英文关键词

accelerator generation ; factor graph ; robotic applications ; out-of-order execution ; non-recurring engineering cost

## 中文关键词

加速器生成；因子图；机器人应用；乱序执行；非重复性工程成本

[返回 Session 9A](index.md) · [ASPLOS 2024 主页](../index.md)