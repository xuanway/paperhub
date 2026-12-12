---
title: "HIR: An MLIR-based Intermediate Representation for Hardware Accelerator Description"
description: "ASPLOS 2024 · Session 10A · HIR：一种基于 MLIR 的硬件加速器描述中间表示"
tags:
  - "ASPLOS2024"
  - "HDL"
  - "HLS"
  - "MLIR"
---

# HIR: An MLIR-based Intermediate Representation for Hardware Accelerator Description

**中文标题：** HIR：一种基于 MLIR 的硬件加速器描述中间表示

**所属 Session：** [Session 10A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Kingshuk Majumder, Uday Bondhugula

**来源：** ASPLOS 2024 第 4 卷，pp. 189–201；[DOI](https://doi.org/10.1145/3623278.3624767)

## 英文摘要

The emergence of machine learning, image and audio processing on edge devices has motivated research towards power-efficient custom hardware accelerators. Though FPGAs are an ideal target for custom accelerators, the difficulty of hardware design and the lack of vendor agnostic, standardized hardware compilation infrastructure has hindered their adoption. This paper introduces HIR, an MLIR-based intermediate representation (IR) and a compiler to design hardware accelerators for affine workloads. HIR replaces the traditional datapath + FSM representation of hardware with datapath + schedules. We implement a compiler that automatically synthesizes the finite-state-machine (FSM) from the schedule description. The IR also provides high-level language features, such as loops and multi-dimensional tensors. The combination of explicit schedules and high-level language abstractions allow HIR to express synchronization-free, finegrained parallelism, as well as high-level optimizations such as loop pipelining and overlapped execution of multiple kernels. Built as a dialect in MLIR, it draws from best IR practices learnt from communities like those of LLVM. While offering rich optimization opportunities and a high-level abstraction, the IR enables sharing of optimizations, utilities and passes with software compiler infrastructure. Our evaluation shows that the generated hardware design is comparable in performance and resource usage with Vitis HLS. We believe that such a common hardware compilation pipeline can help accelerate the research in language design for hardware description. KEYWORDS HDL, HLS, MLIR, Verilog, accelerator, FPGA

## 中文摘要

机器学习、图像与音频处理在边缘设备上的兴起，推动了面向高能效定制硬件加速器的研究。尽管 FPGA 是定制加速器的理想目标，但硬件设计的难度以及缺乏厂商无关、标准化的硬件编译基础设施，阻碍了它们的采用。本文介绍 HIR，一种基于 MLIR 的中间表示（IR）以及用于为仿射（affine）工作负载设计硬件加速器的编译器。HIR 用数据通路 + 调度（datapath + schedules）取代了传统的数据通路 + 有限状态机（FSM）的硬件表示。我们实现了一个编译器，可从调度描述自动综合出有限状态机（FSM）。该 IR 还提供高层语言特性，如循环与多维张量。显式调度与高层语言抽象的结合，使 HIR 能够表达无同步的细粒度并行，以及循环流水化和多内核重叠执行等高层优化。它作为 MLIR 中的一个方言构建，汲取了 LLVM 等社区所总结的最佳 IR 实践。在提供丰富优化机会与高层抽象的同时，该 IR 使优化、工具与 pass 能够与软件编译器基础设施共享。我们的评估表明，所生成的硬件设计在性能与资源使用上可与 Vitis HLS 相比。我们相信，这样一条通用的硬件编译流水线有助于加速硬件描述语言设计方面的研究。关键词 HDL、HLS、MLIR、Verilog、加速器、FPGA

## 英文关键词

HDL ; HLS ; MLIR ; Verilog ; FPGA

## 中文关键词

HDL；HLS；MLIR；Verilog；FPGA

[返回 Session 10A](index.md) · [ASPLOS 2024 主页](../index.md)