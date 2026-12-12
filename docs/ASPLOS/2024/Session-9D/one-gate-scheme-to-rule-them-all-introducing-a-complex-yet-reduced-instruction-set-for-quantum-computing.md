---
title: "One Gate Scheme to Rule Them All: Introducing a Complex Yet Reduced Instruction Set for Quantum Computing"
description: "ASPLOS 2024 · Session 9D · 一套通吃的门方案：为量子计算引入复杂而精简的指令集"
tags:
  - "ASPLOS2024"
  - "quantum instruction set"
  - "two-qubit gate synthesis"
  - "SU(4) group"
---

# One Gate Scheme to Rule Them All: Introducing a Complex Yet Reduced Instruction Set for Quantum Computing

**中文标题：** 一套通吃的门方案：为量子计算引入复杂而精简的指令集

**所属 Session：** [Session 9D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jianxin Chen, Dawei Ding, Weiyuan Gong, Cupjin Huang, Qi Ye

**来源：** ASPLOS 2024 第 2 卷，pp. 779–796；[DOI](https://doi.org/10.1145/3620665.3640386)

## 英文摘要

The design and architecture of a quantum instruction set are paramount to the performance of a quantum computer. This work introduces a gate scheme for qubits with XX +YY coupling that directly and efficiently realizes any two-qubit gate up to single-qubit gates. First, this scheme enables high-fidelity execution of quantum operations, especially when decoherence is the primary error source. Second, since the scheme spans the entire SU(4) group of two-qubit gates, we can use it to attain the optimal two-qubit gate count for algorithm implementation. These two advantages in synergy give rise to a quantum Complex yet Reduced Instruction Set Computer (CRISC). Though the gate scheme is compact, it supports a comprehensive array of quantum operations. This may seem paradoxical but is realizable due to the fundamental differences between quantum and classical computer architectures. Using our gate scheme, we observe marked improvements across various applications, including generic n-qubit gate synthesis, quantum volume, and qubit routing. Furthermore, the proposed scheme also realizes a gate locally equivalent to the commonly used CNOT gate with a gate time of π/2g , where g is the two-qubit coupling. The AshN scheme is also completely impervious to ZZ error, the main coherent error in transversely coupled systems, as the control parameters implementing the gates can be easily adjusted to take the ZZ term into account.

## 中文摘要

量子指令集的设计与架构对量子计算机的性能至关重要。本工作引入了一种面向具有 ?? +?? 耦合的量子比特的门方案，它可直接且高效地实现任意双量子比特门（至多相差单量子比特门）。首先，该方案使得量子操作能够高保真地执行，尤其当退相干是主要误差来源时。其次，由于该方案覆盖了双量子比特门的整个 SU(4) 群，我们可以用它达到算法实现所需的最优双量子比特门数。这两项优势协同作用，产生了一个量子版的复杂而精简指令集计算机（Complex yet Reduced Instruction Set Computer，CRISC）。尽管该门方案十分紧凑，它却支持一整套全面的量子操作。这看似矛盾，但由于量子与经典计算机架构之间的根本差异，它是可实现的。使用我们的门方案，我们在多种应用中观察到明显改进，包括通用 ?-量子比特门综合、量子体积以及量子比特路由。此外，所提出的方案还能实现一个在局部等价于常用 CNOT 门的门，其门时间为 ? 2?，其中 ? 是双量子比特耦合强度。AshN 方案同样完全不受 ?? 误差影响——这是横向耦合系统中的主要相干误差，因为实现这些门的控制参数可以很容易地调整以将 ?? 项考虑在内。

## 英文关键词

quantum instruction set ; two-qubit gate synthesis ; SU(4) group ; quantum volume ; qubit routing

## 中文关键词

量子指令集；双量子比特门综合；SU(4) 群；量子体积；量子比特路由

[返回 Session 9D](index.md) · [ASPLOS 2024 主页](../index.md)