---
title: "Atomique: A Quantum Compiler for Reconfigurable Neutral Atom Arrays"
description: "ISCA 2024 · Session 3B · Atomique：面向可重构中性原子阵列的量子编译器"
tags:
  - "ISCA2024"
  - "Quantum Computing"
  - "Quantum Compiler"
  - "Atom Array"
---

# Atomique: A Quantum Compiler for Reconfigurable Neutral Atom Arrays

**中文标题：** Atomique：面向可重构中性原子阵列的量子编译器

**所属 Session：** [Session 3B](index.md) · [ISCA 2024](../index.md)

**作者：** Hanrui Wang, Pengyu Liu, Daniel Bochen Tan, Yilian Liu, Jiaqi Gu, David Z. Pan, Jason Cong, Umut A. Acar, Song Han

**来源：** ISCA 2024，pp. 293–309；[DOI](https://doi.org/10.1109/ISCA59077.2024.00030)

## 英文摘要

The neutral atom array has gained prominence in quantum computing for its scalability and operation fidelity. Previous works focus on fixed atom arrays (FAAs) that require extensive SWAP operations for long-range interactions. This work explores a novel architecture reconfigurable atom arrays (RAAs), also known as field programmable qubit arrays (FPQAs), which allows for coherent atom movements during circuit execution under some constraints. Such atom movements, which are unique to this architecture, could reduce the cost of long-range interactions significantly if the atom movements could be scheduled strategically. In this work, we introduce Atomique, a compilation framework designed for qubit mapping, atom movement, and gate scheduling for RAA. Atomique contains a qubit-array mapper to decide the coarse-grained mapping of the qubits to arrays, leveraging MAX k-Cut on a constructed gate frequency graph to minimize SWAP overhead. Subsequently, a qubit-atom mapper determines the fine-grained mapping of qubits to specific atoms in the array and considers load balance to prevent hardware constraint violations. We further propose a router that identifies parallel gates, schedules them simultaneously, and reduces depth. We evaluate Atomique across 20+ diverse benchmarks, including generic circuits (arbitrary, QASMBench, SupermarQ), quantum simulation, and QAOA circuits. Atomique consistently outperforms IBM Superconducting, FAA with long-range gates, and FAA with rectangular and triangular topologies, achieving significant reductions in depth and the number of two-qubit gates.

## 中文摘要

中性原子阵列因其可扩展性与操作保真度而在量子计算领域崭露头角。此前的工作主要聚焦于固定的原子阵列（fixed atom arrays，FAA），这类阵列在执行远程相互作用时需要大量的 SWAP 操作。本文探索一种新颖的架构——可重构原子阵列（reconfigurable atom arrays，RAA），也称为现场可编程量子比特阵列（field programmable qubit arrays，FPQAs），它允许在电路执行过程中进行相干的原子移动，但需满足一定的约束。这类为该架构所独有的原子移动，若能被策略性地调度，就可以显著降低远程相互作用的代价。在本工作中，我们提出 Atomique，一个为 RAA 设计的、用于量子比特映射、原子移动与门调度的编译框架。Atomique 包含一个量子比特-阵列映射器（qubit-array mapper），用于决定量子比特到阵列的粗粒度映射，它在一张构造出的门频率图（gate frequency graph）上运用 MAX k-Cut，以最小化 SWAP 开销。随后，量子比特-原子映射器（qubit-atom mapper）确定量子比特到阵列中特定原子的细粒度映射，并考虑负载均衡，以避免违反硬件约束。我们进一步提出一个路由器（router），它识别可并行的门、将它们同时调度，并降低线路深度。我们在 20 多个多样化基准上评估了 Atomique，包括通用线路（arbitrary、QASMBench、SupermarQ）、量子模拟以及 QAOA 线路。与 IBM 超导方案、采用远程门的 FAA，以及采用矩形与三角形拓扑的 FAA 相比，Atomique 始终表现更优，在线路深度与双量子比特门数量上取得了显著降低。

## 英文关键词

Quantum Computing; Quantum Compiler; Atom Array; Neutral Atom; Qubit Mapping; Gate Scheduling; Rydberg Atom

## 中文关键词

量子计算；量子编译器；原子阵列；中性原子；量子比特映射；门调度；里德堡原子

[返回 Session 3B](index.md) · [ISCA 2024 主页](../index.md)
