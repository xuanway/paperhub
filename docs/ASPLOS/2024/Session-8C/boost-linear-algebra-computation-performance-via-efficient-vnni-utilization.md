---
title: "Boost Linear Algebra Computation Performance via Efficient VNNI Utilization"
description: "ASPLOS 2024 · Session 8C · 通过高效利用 VNNI 提升线性代数计算性能"
tags:
  - "ASPLOS2024"
  - "VNNI"
  - "dense linear algebra"
  - "auto-vectorization"
---

# Boost Linear Algebra Computation Performance via Efficient VNNI Utilization

**中文标题：** 通过高效利用 VNNI 提升线性代数计算性能

**所属 Session：** [Session 8C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hao Zhou, Qiukun Han, Heng Shi, Yalin Zhang, Jianguo Yao

**来源：** ASPLOS 2024 第 3 卷，pp. 149–163；[DOI](https://doi.org/10.1145/3620666.3651333)

## 英文摘要

Intel’s Vector Neural Network Instruction (VNNI) provides higher efficiency on calculating dense linear algebra (DLA) computations than conventional SIMD instructions. However, existing auto-vectorizers frequently deliver suboptimal utilization of VNNI by either failing to recognize VNNI’s unique computation pattern at the innermost loops/basic blocks, or producing inferior code through constrained and rudimentary peephole optimizations/pattern matching techniques. Auto-tuning frameworks might generate proficient code but are hampered by the necessity for sophisticated pattern templates and extensive search processes. This paper introduces a novel compilation methodology that generates high-performance VNNI-enabled code. By leveraging DLA’s salient characteristics to identify VNNI’s utilization opportunities, it proceeds to pinpoint the most effective strategies for feeding VNNI’s inputs and hinding VNNI’s execution latency via efficient memory access and register/cache reuse and exploited instruction-level parallelism. A tailored static cost analysis model guides this exploration, determining critical parameters for effective code transformation and generation. The evaluation on DLA and DNN workloads show that our framework outperforms state-of-the-art industrial compilers and research works.

## 中文摘要

Intel 的向量神经网络指令（VNNI）在计算稠密线性代数（DLA）运算时比传统 SIMD 指令具有更高的效率。然而，现有的自动向量化器对 VNNI 的利用往往是次优的：它们要么无法在最内层循环/基本块中识别出 VNNI 特有的计算模式，要么受制于约束性强且简陋的窥孔优化/模式匹配技术而生成较差的代码。自动调优框架或许能生成高效的代码，但受制于对复杂模式模板和大量搜索过程的需求。本文提出一种新的编译方法，用于生成高性能的、启用 VNNI 的代码。它利用 DLA 的显著特征来识别 VNNI 的利用机会，进而通过高效的访存和寄存器/缓存复用以及所利用的指令级并行，找出为 VNNI 提供输入并隐藏 VNNI 执行延迟的最有效策略。一个定制的静态代价分析模型指导这一探索，确定有效代码变换与生成的关键参数。在 DLA 和 DNN 工作负载上的评估表明，我们的框架优于最先进的工业编译器和研究工作。

## 英文关键词

VNNI ; dense linear algebra ; auto-vectorization ; static cost analysis ; code generation

## 中文关键词

VNNI；稠密线性代数；自动向量化；静态代价分析；代码生成

[返回 Session 8C](index.md) · [ASPLOS 2024 主页](../index.md)