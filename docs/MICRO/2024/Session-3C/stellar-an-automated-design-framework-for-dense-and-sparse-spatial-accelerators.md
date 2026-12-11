---
title: "Stellar: An Automated Design Framework for Dense and Sparse Spatial Accelerators"
description: "MICRO 2024 · Session 3C · Stellar：面向稠密与稀疏空间加速器的自动化设计框架"
tags:
  - "MICRO2024"
  - "Spatial Accelerator"
  - "Design Automation"
  - "Agile Hardware Development"
---

# Stellar: An Automated Design Framework for Dense and Sparse Spatial Accelerators

**中文标题：** Stellar：面向稠密与稀疏空间加速器的自动化设计框架

**所属 Session：** [Session 3C](index.md) · [MICRO 2024](../index.md)

**作者：** Hasan Nazim Genc, Hansung Kim, Prashanth Ganesh, Yakun Sophia Shao

**来源：** MICRO 2024，pp. 409–422；[DOI](https://doi.org/10.1109/MICRO61859.2024.00038)

## 英文摘要

Domain-specific hardware, coupled with co-designed algorithmic optimizations, plays a pivotal role in accelerating both dense and sparse workloads, surpassing the capability of general-purpose platforms. However, the diverse nature of these specialized hardware platforms makes it challenging to systematically implement, evaluate, and compare different solutions. To address these shortcomings, we introduce Stellar, a novel accelerator design framework tailored for dense and sparse spatial accelerators. Stellar introduces abstractions that systematically decouple different dimensions of accelerator design, addressing the need for a clear separation of concerns for automated design solutions. This modular approach enhances the clarity and flexibility of the design process, while enabling automated hardware generation for a range of dense and sparse accelerator designs. Stellar outputs synthesizable Verilog implementations of these accelerators, paired with RISC-V programming interfaces. We demonstrate that Stellar-generated accelerators are comparable to hand-written, high-quality hardware designs, enabling effective evaluation, comparison, and design-space exploration for both dense and sparse accelerators.

## 中文摘要

专用领域硬件配合协同设计的算法优化，在加速稠密与稀疏工作负载方面发挥着关键作用，其能力超越通用平台。然而，这类专用硬件平台形态多样，使得系统化地实现、评估与比较不同方案颇具挑战。针对这些不足，我们提出 Stellar——一个面向稠密与稀疏空间加速器的新颖加速器设计框架。Stellar 引入若干抽象，系统性地解耦加速器设计的不同维度，满足自动化设计方案对关注点清晰分离的需求。这种模块化方法提升了设计流程的清晰度与灵活性，同时支持为一类稠密与稀疏加速器设计自动生成硬件。Stellar 输出这些加速器的可综合 Verilog 实现，并配套 RISC-V 编程接口。我们表明，Stellar 生成的加速器可与手写的高质量硬件设计相媲美，从而能够对稠密与稀疏加速器进行有效评估、比较与设计空间探索。

## 英文关键词

spatial accelerator; domain-specific architecture; design automation; Verilog generation; design-space exploration

## 中文关键词

空间加速器；领域专用架构；设计自动化；Verilog 生成；设计空间探索

## 代码与研究制品

- 代码仓库（论文脚注声明开源）：[https://github.com/hngenc/stellar](https://github.com/hngenc/stellar)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 3C](index.md) · [MICRO 2024 主页](../index.md)
