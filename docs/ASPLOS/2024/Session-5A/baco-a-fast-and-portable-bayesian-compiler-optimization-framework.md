---
title: "BaCO: A Fast and Portable Bayesian Compiler Optimization Framework"
description: "ASPLOS 2024 · Session 5A · BaCO：快速且可移植的贝叶斯编译器优化框架"
tags:
  - "ASPLOS2024"
  - "Bayesian optimization"
  - "autotuning"
  - "compilers"
---

# BaCO: A Fast and Portable Bayesian Compiler Optimization Framework

**中文标题：** BaCO：快速且可移植的贝叶斯编译器优化框架

**所属 Session：** [Session 5A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Erik Orm Hellsten, Artur Souza, Johannes Lenfers, Rubens Lacouture, Olivia Hsu, Adel Ejjeh, Fredrik Kjolstad, Michel Steuwer, Kunle Olukotun, Luigi Nardi

**来源：** ASPLOS 2024 第 4 卷，pp. 19–42；[DOI](https://doi.org/10.1145/3623278.3624770)

## 英文摘要

We introduce the Bayesian Compiler Optimization framework (BaCO), a general purpose autotuner for modern compilers targeting CPUs, GPUs, and FPGAs. BaCO provides the flexibility needed to handle the requirements of modern autotuning tasks. Particularly, it deals with permutation, ordered, and continuous parameter types along with both known and unknown parameter constraints. To reason about these parameter types and efficiently deliver high-quality code, BaCO uses Bayesian optimization algorithms specialized towards the autotuning domain. We demonstrate BaCO’s effectiveness on three modern compiler systems: TACO, RISE & ELEVATE, and HPVM2FPGA for CPUs, GPUs, and FPGAs respectively. For these domains, BaCO outperforms current state-of-the-art auto-tuners by delivering on average 1.36×–1.56× faster code with a tiny search budget, and BaCO is able to reach expert-level performance 2.9×–3.9× faster.

## 中文摘要

我们介绍贝叶斯编译器优化框架（BaCO），一个面向 CPU、GPU 和 FPGA 上现代编译器的通用自动调优器。BaCO 提供了应对现代自动调优任务需求所需的灵活性。特别是，它处理排列型（permutation）、有序型（ordered）和连续型（continuous）参数类型，以及已知和未知的参数约束。为了对这些参数类型进行推理并高效地产出高质量代码，BaCO 使用了面向自动调优领域的专用贝叶斯优化算法。我们在三个现代编译器系统上展示了 BaCO 的有效性：分别面向 CPU、GPU 和 FPGA 的 TACO、RISE & ELEVATE 以及 HPVM2FPGA。在这些领域中，BaCO 优于当前最先进的自动调优器，在极小的搜索预算下平均给出快 1.36×–1.56× 的代码，并且 BaCO 能够以快 2.9×–3.9× 的速度达到专家级性能。

## 英文关键词

Bayesian optimization ; autotuning ; compilers ; FPGA ; code generation

## 中文关键词

贝叶斯优化；自动调优；编译器；FPGA；代码生成

[返回 Session 5A](index.md) · [ASPLOS 2024 主页](../index.md)