---
title: "Hydride: A Retargetable and Extensible Synthesis-based Compiler for Modern Hardware Architectures"
description: "ASPLOS 2024 · Session 7B · Hydride：面向现代硬件架构的可重定向、可扩展综合式编译器"
tags:
  - "ASPLOS2024"
  - "retargetable compilation"
  - "instruction set architecture"
  - "AutoLLVM IR"
---

# Hydride: A Retargetable and Extensible Synthesis-based Compiler for Modern Hardware Architectures

**中文标题：** Hydride：面向现代硬件架构的可重定向、可扩展综合式编译器

**所属 Session：** [Session 7B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Akash Kothari, Abdul Rafae Noor, Muchen Xu, Hassam Uddin, Dhruv Baronia, Stefanos Baziotis, Vikram Adve, Charith Mendis, Sudipta Sengupta

**来源：** ASPLOS 2024 第 2 卷，pp. 514–529；[DOI](https://doi.org/10.1145/3620665.3640385)

## 英文摘要

As modern hardware architectures evolve to support increasingly diverse, complex instruction sets for meeting the performance demands of modern workloads in image processing, deep learning, etc., it has become ever more crucial for compilers to provide robust support for evolution of their internal abstractions and retargetable code generation support to keep pace with emerging instruction sets. We propose Hydride, a novel approach to compiling for complex, emerging hardware architectures. Hydride uses vendor-defined pseudocode specifications of multiple hardware ISAs to automatically design retargetable instructions for AutoLLVM IR, an extensible compiler IR which consists of (formally defined) language-independent and target-independent LLVM IR instructions to compile to those ISAs, and automatically generated instruction selection passes to lower AutoLLVM IR to each of the specified hardware ISAs. Hydride also includes a code synthesizer that automatically generates code generation support for schedule-based languages, such as Halide, to optimally generate AutoLLVM IR. Our results show that Hydride is able to represent 3,557 instructions combined in x86, Hexagon, ARM architectures using only 397 AutoLLVM IR instructions, including (Intel) SSE2, SSE4, AVX, AVX2, AVX512, (Qualcomm) Hexagon HVX, and (ARM) NEON vector ISAs. We created a new Halide compiler with Hydride using only a formal semantics of Halide IR, leveraging the auto-generated AutoLLVM IR and back-ends for the three hardware architectures. Across kernels from deep learning and image processing, this compiler is able to perform just as well as the mature, production Halide compiler on Hexagon, and outperform on x86 by 8% and ARM by 3%. Hydride also outperforms the production Halide’s LLVM back end by 12% on x86, 100% on HVX, and 26% on ARM across the same kernels.

## 中文摘要

随着现代硬件架构不断演进，为满足图像处理、深度学习等现代工作负载的性能需求而支持日益多样、复杂的指令集，编译器必须稳健地支持其内部抽象的演进，并提供可重定向的代码生成支持，以跟上新兴指令集的步伐。我们提出 Hydride，一种为复杂新兴硬件架构进行编译的新方法。Hydride 利用多种硬件 ISA 的厂商定义伪代码规范，自动为 AutoLLVM IR 设计可重定向指令——AutoLLVM IR 是一种可扩展的编译器 IR，由（形式化定义的）语言无关且目标无关的 LLVM IR 指令组成，用于向这些 ISA 编译；同时自动生成指令选择遍，把 AutoLLVM IR 下沉到各个指定的硬件 ISA。Hydride 还包含一个代码综合器，可为 Halide 等基于调度的语言自动生成代码生成支持，以最优方式生成 AutoLLVM IR。我们的结果表明，Hydride 仅用 397 条 AutoLLVM IR 指令即可表示 x86、Hexagon、ARM 架构中合计 3,557 条指令，其中包括（Intel）SSE2、SSE4、AVX、AVX2、AVX512、（Qualcomm）Hexagon HVX 以及（ARM）NEON 向量 ISA。我们仅使用 Halide IR 的形式化语义，借助自动生成的 AutoLLVM IR 和面向这三个硬件架构的后端，用 Hydride 构建了一个新的 Halide 编译器。在来自深度学习和图像处理的核心上，该编译器在 Hexagon 上的表现与成熟的生产级 Halide 编译器相当，在 x86 上超出 8%，在 ARM 上超出 3%。在相同核心上，Hydride 相比生产级 Halide 的 LLVM 后端在 x86 上提升 12%，在 HVX 上提升 100%，在 ARM 上提升 26%。

## 英文关键词

retargetable compilation ; instruction set architecture ; AutoLLVM IR ; instruction selection ; Halide

## 中文关键词

可重定向编译；指令集架构；AutoLLVM IR；指令选择；Halide

[返回 Session 7B](index.md) · [ASPLOS 2024 主页](../index.md)