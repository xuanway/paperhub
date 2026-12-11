---
title: "Revet: A Language and Compiler for Dataflow Threads"
description: "HPCA 2024 · Reconfigurable Architecture & FPGA"
tags:
  - "HPCA2024"
  - "Reconfigurable Architecture & FPGA"
---

# Revet: A Language and Compiler for Dataflow Threads

**作者：** Alexander C. Rucker, Shiv Sundram, Coleman Smith, Fredrik Kjolstad, Kunle Olukotun（Stanford University）；Matthew Vilim, Raghu Prabhakar（SambaNova Systems, Inc.）

**会议：** HPCA 2024，pp. 61–74；[DOI](https://doi.org/10.1109/HPCA57654.2024.00016)

---

## 中文标题

Revet：面向数据流线程的语言与编译器

## 英文摘要

Spatial dataflow architectures such as reconfigurable dataflow accelerators (RDA) can provide much higher performance and efficiency than CPUs and GPUs. In particular, vectorized reconfigurable dataflow accelerators (vRDA) in recent literature represent a design point that enhances the efficiency of dataflow architectures with vectorization. Today, vRDAs can be exploited using either hard-coded kernels or MapReduce languages like Spatial, which cannot vectorize data-dependent control flow. In contrast, CPUs and GPUs can be programmed using general-purpose threaded abstractions.

The ideal combination would be the generality of a threaded programming model coupled with the efficient execution model of a vRDA. We introduce Revet: a programming model, compiler, and execution model that lets threaded applications run efficiently on vRDAs. The Revet programming language uses threads to support a broader range of applications than prior parallel-patterns approaches, and our MLIR-based compiler lowers this language to a generic dataflow backend that operates on streaming tensors. Finally, we show that mapping threads to dataflow out-performs GPUs, the current state-of-the-art for threaded accelerators, by 3.8x.

## 中文摘要

空间数据流架构（如可重构数据流加速器 RDA）能够提供远高于 CPU 与 GPU 的性能与能效。近年来文献中的向量化可重构数据流加速器（vRDA）代表了一种借助向量化提升数据流架构效率的设计点。目前，使用 vRDA 的方式要么是硬编码内核，要么是 Spatial 之类的 MapReduce 语言，而后者无法向量化依赖数据的控制流。相比之下，CPU 与 GPU 可用通用线程抽象进行编程。

理想组合是既有线程编程模型的通用性，又具 vRDA 的高效执行模型。本文提出 Revet：一套编程模型、编译器与执行模型，使线程化应用能在 vRDA 上高效运行。Revet 编程语言以线程为抽象，所支持的应用程序范围比既有的并行模式方案更广；我们基于 MLIR 的编译器将该语言下沉到面向流式张量的通用数据流后端。最后，我们表明将线程映射到数据流的性能比 GPU（当前线程化加速器的最先进水平）高出 3.8 倍。

## 英文关键词

Reconfigurable Architectures; Dataflow; RDA; vRDA; CGRA; Programming Models; Languages; Dataflow Threads

## 中文关键词

可重构架构；数据流；可重构数据流加速器；向量化 RDA；CGRA；编程模型；语言；数据流线程

[返回 Session 1B](index.md) · [HPCA 2024 主页](../index.md)
