---
title: "A SAT Scalpel for Lattice Surgery: Representation and Synthesis of Subroutines for Surface-Code Fault-Tolerant Quantum Computing"
description: "ISCA 2024 · Session 3B · 面向格点手术的 SAT 手术刀：表面码容错量子计算中子程序的表示与综合"
tags:
  - "ISCA2024"
  - "quantum"
  - "fault-tolerant"
  - "lattice surgery"
---

# A SAT Scalpel for Lattice Surgery: Representation and Synthesis of Subroutines for Surface-Code Fault-Tolerant Quantum Computing

**中文标题：** 面向格点手术的 SAT 手术刀：表面码容错量子计算中子程序的表示与综合

**所属 Session：** [Session 3B](index.md) · [ISCA 2024](../index.md)

**作者：** Daniel Bochen Tan, Murphy Yuezhen Niu, Craig Gidney

**来源：** ISCA 2024，pp. 325–339；[DOI](https://doi.org/10.1109/ISCA59077.2024.00032)

## 英文摘要

Quantum error correction is necessary for large-scale quantum computing. A promising quantum error correcting code is the surface code. For this code, fault-tolerant quantum computing (FTQC) can be performed via lattice surgery, i.e., splitting and merging patches of code. Given the frequent use of certain lattice-surgery subroutines (LaS), it becomes crucial to optimize their design in order to minimize the overall spacetime volume of FTQC. In this study, we define the variables to represent LaS and the constraints on these variables. Leveraging this formulation, we develop a synthesizer for LaS, LaSsynth, that encodes a LaS construction problem into a SAT instance, subsequently querying SAT solvers for a solution. Starting from a baseline design, we can gradually invoke the solver with shrinking spacetime volume to derive more compact designs. Due to our foundational formulation and the use of SAT solvers, LaSsynth can exhaustively explore the design space, yielding optimal designs in volume. For example, it achieves 8% and 18% volume reduction respectively over two states-of-the-art human designs for the 15-to-1 T-factory, a bottleneck in FTQC.

## 中文摘要

量子纠错是大规模量子计算所必需的。表面码（surface code）是一种颇具前景的量子纠错码。对于该码，容错量子计算（fault-tolerant quantum computing，FTQC）可以通过格点手术（lattice surgery）来完成，即对码块（patch）进行拆分与合并。鉴于某些格点手术子程序（lattice-surgery subroutines，LaS）被频繁使用，优化它们的设计以最小化 FTQC 的总时空体积（spacetime volume）就变得至关重要。在本研究中，我们定义了用于表示 LaS 的变量以及施加在这些变量上的约束。借助这一形式化表述，我们开发了一个面向 LaS 的综合器 LaSsynth，它把 LaS 构造问题编码为一个 SAT 实例，随后向 SAT 求解器查询解。从基线设计出发，我们可以不断在逐步收缩的时空体积下调用求解器，从而推导出更紧凑的设计。得益于这一基础性的形式化方法以及对 SAT 求解器的使用，LaSsynth 能够穷尽地探索设计空间，得到在体积上最优的设计。例如，对于 FTQC 中的瓶颈——15 比 1 T 工厂（15-to-1 T-factory），LaSsynth 相较两个最先进的、由人工完成的设计分别实现了 8% 与 18% 的体积缩减。

## 英文关键词

quantum; fault-tolerant; lattice surgery; synthesis; surface code; compilation

## 中文关键词

量子；容错；格点手术；综合；表面码；编译

[返回 Session 3B](index.md) · [ISCA 2024 主页](../index.md)
