---
title: "AIO: An Abstraction for Performance Analysis Across Diverse Accelerator Architectures"
description: "ISCA 2024 · Session 5A · AIO：一种面向多样化加速器架构性能分析的抽象"
tags:
  - "ISCA2024"
  - "specialization"
  - "performance modeling"
  - "accelerators"
---

# AIO: An Abstraction for Performance Analysis Across Diverse Accelerator Architectures

**中文标题：** AIO：一种面向多样化加速器架构性能分析的抽象

**所属 Session：** [Session 5A](index.md) · [ISCA 2024](../index.md)

**作者：** Joseph Rogers, Taha Soliman, Magnus Jahre

**来源：** ISCA 2024，pp. 487–500；[DOI](https://doi.org/10.1109/ISCA59077.2024.00043)

## 英文摘要

Specialization is the key approach for continued performance growth beyond the end of Dennard scaling. Academics and industry are hence continuously proposing new accelerator architectures, including conventional Domain-Specific Accelerators (DSAs) and emerging Processing in Memory (PIM) accelerators. We are thus fast approaching an era in which early-stage accelerator analysis is critical for maintaining the productivity of software developers, system software designers, and computer architects — to ensure that they focus time-consuming implementation and optimization efforts on the most favorable class of accelerators for the problem at hand. Unfortunately, existing approaches fall short because they either adopt a level of abstraction that is too high — and therefore are unable to account for key performance phenomena — or too low — because they focus on details that do not generalize across diverse accelerators. Our Architecture-Independent Operation (AIO) abstraction addresses this issue by leveraging that accelerators typically focus on data-level parallelism, and an AIO is hence a key piece of algorithm-level data-parallel work that remains the same across diverse accelerators. To demonstrate that the AIO abstraction can be accurate and useful, we create the AccMe performance model which predicts kernel performance by estimating the number of clock cycles spent on compute, memory, and invocation overhead while accounting for overlap between compute and memory cycles as well as finite memory bandwidth. We demonstrate that AccMe can be accurate, i.e., it yields an average performance prediction error of 5.6% across our diverse kernels and accelerators. This is a significant improvement over the 20.6% average error of curve-fitted Roofline which provides the best-case accuracy of Roofline's operational intensity abstraction. We further demonstrate that AccMe is useful through three case studies that illustrate (i) how developers can use AccMe for accelerator selection under uncertainty; (ii) how system software can use AccMe for scheduling — and thereby improve throughput by 2.8× on average compared to Roofline-driven scheduling; and (iii) how computer architects can use AccMe for architectural exploration.

## 中文摘要

专用化（specialization）是延续登纳德缩放（Dennard scaling）终结之后性能增长的关键途径。因此，学术界与工业界不断提出新的加速器架构，包括传统的领域专用加速器（Domain-Specific Accelerators, DSA）以及新兴的存内计算（Processing in Memory, PIM）加速器。由此，我们正快速迈入一个时代：早期的加速器分析对于维持软件开发人员、系统软件设计者和计算机体系结构设计者的生产力至关重要——以确保他们能把耗时的实现与优化工作聚焦于最适合当前问题的那一类加速器上。遗憾的是，现有方法均存在不足：它们要么采用过高的抽象层次——从而无法刻画关键的体系结构性能现象——要么采用过低的抽象层次——因为它们关注的是无法在多样化加速器之间泛化的细节。我们提出的体系结构无关操作（Architecture-Independent Operation, AIO）抽象解决了这一问题：它利用加速器通常聚焦于数据级并行这一事实，因此一个 AIO 就是算法级数据并行工作中保持相同的关键片段，并在多样化的加速器上保持一致。为证明 AIO 抽象既准确又实用，我们构建了 AccMe 性能模型，它通过估计用于计算、访存以及调用开销（invocation overhead）的时钟周期数来预测内核（kernel）性能，同时考虑了计算周期与访存周期之间的重叠以及有限的存储带宽。我们证明 AccMe 是准确的，即在我们多样化的内核与加速器上，它给出的平均性能预测误差为 5.6%。相比曲线拟合版 Roofline 的 20.6% 平均误差（这已是 Roofline 操作性强度抽象所能达到的最佳精度），这是一个显著的改进。我们进一步通过三个案例研究说明 AccMe 的实用性，它们分别展示：(i) 开发人员如何在不确定性下使用 AccMe 进行加速器选型；(ii) 系统软件如何使用 AccMe 进行调度——从而相比由 Roofline 驱动的调度平均提升 2.8× 的吞吐量；(iii) 计算机体系结构设计者如何使用 AccMe 进行体系结构探索。

## 英文关键词

specialization; performance modeling; accelerators; processing in memory

## 中文关键词

专用化；性能建模；加速器；存内计算

[返回 Session 5A](index.md) · [ISCA 2024 主页](../index.md)
