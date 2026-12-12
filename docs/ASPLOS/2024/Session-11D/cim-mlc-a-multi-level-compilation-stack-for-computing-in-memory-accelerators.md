---
title: "CIM-MLC: A Multi-level Compilation Stack for Computing-In-Memory Accelerators"
description: "ASPLOS 2024 · Session 11D · CIM-MLC：面向存内计算加速器的多层级编译栈"
tags:
  - "ASPLOS2024"
  - "computing-in-memory"
  - "multi-level compilation"
  - "hardware abstraction"
---

# CIM-MLC: A Multi-level Compilation Stack for Computing-In-Memory Accelerators

**中文标题：** CIM-MLC：面向存内计算加速器的多层级编译栈

**所属 Session：** [Session 11D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Songyun Qu, Shixin Zhao, Bing Li, Yintao He, Xuyi Cai, Lei Zhang, Ying Wang

**来源：** ASPLOS 2024 第 2 卷，pp. 185–200；[DOI](https://doi.org/10.1145/3620665.3640359)

## 英文摘要

In recent years, various computing-in-memory (CIM) processors have been presented, showing superior performance over traditional architectures. To unleash the potential of various CIM architectures, such as device precision, crossbar size, and crossbar number, it is necessary to develop compilation tools that are fully aware of the CIM architectural details and implementation diversity. However, due to the lack of architectural support in current popular open-source compiling stacks such as TVM, existing CIM designs either manually deploy networks or build their own compilers, which is time-consuming and labor-intensive. Although some works expose the specific CIM device programming interfaces to compilers, they are often bound to a fixed CIM architecture, lacking the flexibility to support the CIM architectures with different computing granularity. On the other hand, existing compilation works usually consider the scheduling of limited operation types (such as crossbar-bound matrix-vector multiplication). Unlike conventional processors, CIM accelerators are featured by their diverse architecture, circuit, and device, which cannot be simply abstracted by a single level if we seek to fully explore the advantages brought by CIM. Therefore, we propose CIM-MLC , a universal multi-level compilation framework for general CIM architectures. In this work, we first establish a general hardware abstraction for CIM architectures and computing modes to represent various CIM accelerators. Based on the proposed abstraction, CIM-MLC can compile tasks onto a wide range of CIM accelerators having different devices, architectures, and programming interfaces. More importantly, compared with existing compilation work, CIM-MLC can explore the mapping and scheduling strategies across multiple architectural tiers in CIM, which form a tractable yet effective design space, to achieve better scheduling and instruction generation results. Experimental results show that CIM-MLC achieves 3.2× inference speedup on average compared to prior CIM-oriented compilation work.

## 中文摘要

近年来，各种存内计算（CIM）处理器被提出，展现出优于传统架构的性能。为释放各种 CIM 架构（如器件精度、交叉阵列尺寸与交叉阵列数量）的潜力，有必要开发充分了解 CIM 架构细节与实现多样性的编译工具。然而，由于当前流行的开源编译栈（如 TVM）缺乏架构支持，现有 CIM 设计要么手工部署网络，要么构建自己的编译器，这既费时又费力。尽管一些工作向编译器暴露了特定的 CIM 器件编程接口，但它们往往绑定到固定的 CIM 架构，缺乏支持不同计算粒度的 CIM 架构的灵活性。另一方面，现有编译工作通常只考虑有限操作类型（例如受交叉阵列限制的矩阵-向量乘法）的调度。与传统处理器不同，CIM 加速器的特点在于其架构、电路与器件的多样性，若要充分挖掘 CIM 带来的优势，就无法用单一层次简单地抽象它们。因此，我们提出 CIM-MLC，一个面向通用 CIM 架构的通用多层级编译框架。在本工作中，我们首先为 CIM 架构与计算模式建立通用的硬件抽象，以表示各种 CIM 加速器。基于所提出的抽象，CIM-MLC 可以将任务编译到具有不同器件、架构与编程接口的广泛 CIM 加速器上。更重要的是，与现有编译工作相比，CIM-MLC 可以探索 CIM 中跨多个架构层级的映射与调度策略，这些层级构成一个可处理且有效的设计空间，从而获得更好的调度与指令生成结果。实验结果表明，与先前面向 CIM 的编译工作相比，CIM-MLC 平均实现了 3.2× 的推理加速。

## 英文关键词

computing-in-memory ; multi-level compilation ; hardware abstraction ; mapping and scheduling ; crossbar

## 中文关键词

存内计算；多层级编译；硬件抽象；映射与调度；交叉阵列

[返回 Session 11D](index.md) · [ASPLOS 2024 主页](../index.md)