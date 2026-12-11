---
title: "Soter: Analytical Tensor-Architecture Modeling and Automatic Tensor Program Tuning for Spatial Accelerators"
description: "ISCA 2024 · Session 8B · Soter：面向空间加速器的分析式张量体系结构建模与自动张量程序调优"
tags:
  - "ISCA2024"
  - "Spatial accelerators"
  - "tensor computations"
  - "code generation"
---

# Soter: Analytical Tensor-Architecture Modeling and Automatic Tensor Program Tuning for Spatial Accelerators

**中文标题：** Soter：面向空间加速器的分析式张量体系结构建模与自动张量程序调优

**所属 Session：** [Session 8B](index.md) · [ISCA 2024](../index.md)

**作者：** Fuyu Wang, Minghua Shen, Yufei Ding, Nong Xiao

**来源：** ISCA 2024，pp. 991–1004；[DOI](https://doi.org/10.1109/ISCA59077.2024.00076)

## 英文摘要

Spatial accelerator is a specialized hardware to provide noticeable performance speed-up for tensor computations. It also brings a challenge to map tensor computations on spatial accelerators. Auto-tuning compiler is one of the most promising directions for tensor mapping. However, existing auto-tuning compilers suffer from either numerous invalid and inefficient programs or inaccurate evaluation of incomplete programs, leading to sub-optimal performance. In this paper, we propose Soter, a novel auto-tuning tensor compilation framework for spatial accelerators. The key is to perform exploration in a both valid and efficient program design space and perform optimization according to accurate evaluation of complete programs. First, we design an analytical model to generate a high-quality program design space, which excludes invalid and inefficient programs. Second, we design an automatic program tuner to efficiently explore the program space and avoid evaluating incomplete programs. Finally, we coordinate the model and the tuner to further improve the quality of program space. The program space is identified by the model and is updated during the exploration of tuner. On average, Soter achieves 2.1× to 3.5× speed-up over the state-of-the-art tensor compilers. Moreover, Soter shows better scalability for larger-scale tensor computations and spatial architectures.

## 中文摘要

空间加速器是一种专用硬件，可为张量计算带来显著的性能加速。它也为在空间加速器上映射张量计算带来了挑战。自动调优编译器是张量映射最有前景的方向之一。然而，现有的自动调优编译器或受困于大量无效且低效的程序，或受困于对不完整程序的不准确评估，从而导致次优性能。在本文中，我们提出 Soter，一种面向空间加速器的全新自动调优张量编译框架。其关键在于在一个既有效又高效的程序设计空间中进行探索，并依据对完整程序的准确评估进行优化。首先，我们设计一个分析式模型以生成高质量的程序设计空间，该空间排除了无效和低效的程序。其次，我们设计一个自动程序调优器以高效探索程序空间，并避免评估不完整的程序。最后，我们将模型与调优器协同起来，以进一步提升程序空间的质量。程序空间由该模型确定，并在调优器的探索过程中不断更新。平均而言，Soter 相对当前最先进的张量编译器实现了 2.1× 至 3.5× 的加速。此外，Soter 对更大规模的张量计算和空间架构表现出更好的可扩展性。

## 英文关键词

Spatial accelerators; tensor computations; code generation

## 中文关键词

空间加速器；张量计算；代码生成

[返回 Session 8B](index.md) · [ISCA 2024 主页](../index.md)
