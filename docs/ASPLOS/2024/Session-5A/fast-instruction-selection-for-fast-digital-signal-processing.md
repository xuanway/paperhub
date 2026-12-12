---
title: "Fast Instruction Selection for Fast Digital Signal Processing"
description: "ASPLOS 2024 · Session 5A · 面向快速数字信号处理的快速指令选择"
tags:
  - "ASPLOS2024"
  - "instruction selection"
  - "fixed-point arithmetic"
  - "intermediate representation"
---

# Fast Instruction Selection for Fast Digital Signal Processing

**中文标题：** 面向快速数字信号处理的快速指令选择

**所属 Session：** [Session 5A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Alexander J Root, Maaz Bin Safeer Ahmad, Dillon Sharlet, Andrew Adams, Shoaib Kamil, Jonathan Ragan-Kelley

**来源：** ASPLOS 2024 第 4 卷，pp. 125–137；[DOI](https://doi.org/10.1145/3623278.3624768)

## 英文摘要

Modern vector processors support a wide variety of instructions for fixed-point digital signal processing. These instructions support a proliferation of rounding, saturating, and type conversion modes, and are often fused combinations of more primitive operations. While these are common idioms in fixed-point signal processing, it is difficult to use these operations in portable code. It is challenging for programmers to write down portable integer arithmetic in a C-like language that corresponds exactly to one of these instructions, and even more challenging for compilers to recognize when these instructions can be used. Our system, Pitchfork, defines a portable fixed-point intermediate representation, FPIR, that captures common idioms in fixed-point code. FPIR can be used directly by programmers experienced with fixed-point, or Pitchfork can automatically lift from integer operations into FPIR using a term-rewriting system (TRS) composed of verified manual and automatically-synthesized rules. Pitchfork then lowers from FPIR into target-specific fixed-point instructions using a set of target-specific TRSs. We show that this approach improves runtime performance of portably-written fixed-point signal processing code in Halide, across a range of benchmarks, by geomean 1.31× on x86 with AVX2, 1.82× on ARM Neon, and 2.44× on Hexagon HVX compared to a standard LLVM-based compiler flow, while maintaining or improving existing compile times.

## 中文摘要

现代向量处理器支持种类繁多的定点数字信号处理指令。这些指令支持大量舍入、饱和与类型转换模式，并且往往是若干更原始操作的融合组合。尽管这些是定点信号处理中的常见惯用法，但在可移植代码中使用这些操作却很困难。程序员难以用类 C 语言写出与这些指令之一精确对应的可移植整数运算代码，而编译器要识别出何时可以使用这些指令更加困难。我们的系统 Pitchfork 定义了一种可移植的定点中间表示 FPIR，它捕捉定点代码中的常见惯用法。熟悉定点的程序员可以直接使用 FPIR，或者 Pitchfork 可以借助一个由经过验证的手工规则与自动合成规则组成的项重写系统（TRS），从整数运算自动提升到 FPIR。随后 Pitchfork 使用一组目标特定的 TRS 将 FPIR 下降为目标特定的定点指令。我们表明，该方法在 Halide 中一系列基准上，相比标准的基于 LLVM 的编译器流程，将以可移植方式编写的定点信号处理代码的运行时性能提升几何平均 1.31×（x86 with AVX2）、1.82×（ARM Neon）和 2.44×（Hexagon HVX），同时保持或改善现有编译时间。

## 英文关键词

instruction selection ; fixed-point arithmetic ; intermediate representation ; term rewriting ; digital signal processing

## 中文关键词

指令选择；定点运算；中间表示；项重写；数字信号处理

[返回 Session 5A](index.md) · [ASPLOS 2024 主页](../index.md)