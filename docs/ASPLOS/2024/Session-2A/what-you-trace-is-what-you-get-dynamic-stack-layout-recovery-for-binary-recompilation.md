---
title: "What You Trace is What You Get: Dynamic Stack-Layout Recovery for Binary Recompilation"
description: "ASPLOS 2024 · Session 2A · 所见即所得：面向二进制重编译的动态栈布局恢复"
tags:
  - "ASPLOS2024"
  - "binary analysis"
  - "binary lifting"
  - "binary rewriting"
---

# What You Trace is What You Get: Dynamic Stack-Layout Recovery for Binary Recompilation

**中文标题：** 所见即所得：面向二进制重编译的动态栈布局恢复

**所属 Session：** [Session 2A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Fabian Parzefall, Chinmay Deshpande, Felicitas Hetzelt, Michael Franz

**来源：** ASPLOS 2024 第 2 卷，pp. 1250–1263；[DOI](https://doi.org/10.1145/3620665.3640371)

## 英文摘要

Users of proprietary and/or legacy programs without vendor support are denied the significant advances in compiler technologies of the past decades. Adapting these technologies to operate directly on binaries without source code is often infeasible. Binary recompilers attempt to bridge this gap by “lifting” binary executables to compiler-level intermediate representations (IR) and “lowering” them back down to executable form, enabling application of the full range of analyses and transformations available in modern compiler infrastructures. Past approaches could not recover local variables in lifted programs with sufficient precision, which is a necessary prerequisite for many compiler-related applications, including performance optimization. They have relied on heuristics failing on certain input programs, or on conservative over-approximations yielding imprecise results. In this paper, we present a novel approach, WYTIWYG, to recover function-local variables within lifted binaries. Our approach is fully automated and preserves functionality for user-provided inputs. This is accomplished by decomposing the recovery of local variables into a series of instrumentation-based dynamic binary analyses. We conduct an extensive set of careful evaluations on the SPECint 2006 benchmark suite, including direct comparisons with two previously published state-of-the-art binary recompilers. Our approach recompiles fully optimized commercial off-the-shelf binaries compiled with the latest compilers. Using performance of recompiled binaries as an indicator of IR-quality, our approach significantly outperforms similar recompilers by 1.18× on average. Furthermore, WYTIWYG accelerates legacy binaries optimized by older compilers by an astounding 1.22×.

## 中文摘要

专有程序和/或没有厂商支持的遗留程序的用户，被剥夺了编译器技术在过去数十年中取得的重大进步。让这些技术直接作用于没有源码的二进制往往不可行。二进制重编译器试图弥合这一差距：将二进制可执行文件「提升」为编译器级的中间表示（IR），再「下降」回可执行形式，从而能够应用现代编译器基础设施中提供的全套分析与变换。过去的方法无法以足够精度恢复被提升程序中的局部变量，而这是包括性能优化在内的许多编译器相关应用的必要前提。它们依赖在某些输入程序上会失败的启发式方法，或依赖导致不精确结果的保守过近似。在本文中，我们提出一种新方法 WYTIWYG，用于恢复被提升二进制中的函数局部变量。我们的方法完全自动化，并保持对用户所提供输入的功能正确性。这是通过将局部变量的恢复分解为一系列基于插桩的动态二进制分析来实现的。我们在 SPECint 2006 基准套件上进行了大量细致的评估，包括与两个先前发表的最先进二进制重编译器的直接对比。我们的方法能够重编译用最新编译器编译的、完全优化的商用现货二进制。以重编译二进制的性能作为 IR 质量的指标，我们的方法平均显著优于同类重编译器 1.18 倍。此外，WYTIWYG 将以旧编译器优化的遗留二进制加速达惊人的 1.22 倍。

## 英文关键词

binary analysis ; binary lifting ; binary rewriting ; recompilation ; stack analysis ; variable recovery

## 中文关键词

二进制分析；二进制提升；二进制重写；重编译；栈分析；变量恢复

[返回 Session 2A](index.md) · [ASPLOS 2024 主页](../index.md)