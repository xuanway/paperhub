---
title: "Learning Generalizable Program and Architecture Representations for Performance Modeling"
description: "SC 2024 · Performance Modeling · 为性能建模学习可泛化的程序与体系结构表示"
tags:
  - "SC2024"
  - "Heterogeneous Computing"
  - "Linear Algebra"
  - "Network"
---

# Learning Generalizable Program and Architecture Representations for Performance Modeling

**中文标题：** 为性能建模学习可泛化的程序与体系结构表示

**所属 Session：** [Performance Modeling](index.md) · [SC 2024](../index.md)

**作者：** Lingda Li, Thomas Flynn, Adolfy Hoisie QUANTUM AND APPROXIMATE COMPUTING I

**来源：** SC 2024，pp. 1037–1051；[DOI](https://doi.org/10.1109/SC41406.2024.00072)

## 英文摘要

Performance modeling is an essential tool in many areas, including performance characterization/optimization, design space exploration, and resource allocation problems, to name a few. However, existing performance modeling approaches have limitations, such as high computational cost for discrete-event simulators, narrow flexibility of hardware emulators, or restricted accuracy/generality of analytical/data-driven models. To address these limitations, this paper proposes PerfVec, a novel deep learning-based performance modeling framework that learns high-dimensional and independent/orthogonal program and microarchitecture representations. Once learned, a program representation can be used to predict its performance on any microarchitecture, and likewise, a microarchitecture representation can be applied in the performance prediction of any program. Additionally, PerfVec yields a foundation model that captures the performance essence of instructions, which can be directly used by developers in numerous performance modeling related tasks without incurring its training cost. The evaluation demonstrates that PerfVec is more general and efficient than previous approaches.

## 中文摘要

性能建模是许多领域的重要工具，包括性能刻画/优化、设计空间探索和资源分配问题等等。然而，现有的性能建模方法存在局限，例如离散事件模拟器计算成本高、硬件模拟器灵活性狭窄，或分析/数据驱动模型的精度与通用性受限。为解决这些局限，本文提出 PerfVec，一种新颖的基于深度学习的性能建模框架，它学习高维且相互独立/正交的程序表示与微体系结构表示。一旦学习完成，程序表示可用于预测其在任何微体系结构上的性能，同样，微体系结构表示也可应用于任何程序的性能预测。此外，PerfVec 产生一个基础模型，捕捉指令的性能本质，开发者可直接将其用于众多性能建模相关任务，而无需承担其训练成本。评估表明，PerfVec 比以往方法更通用、更高效。

## 中文关键词

性能建模；深度学习；程序表示；微体系结构表示；设计空间探索

[返回 Performance Modeling](index.md) · [SC 2024 主页](../index.md)
