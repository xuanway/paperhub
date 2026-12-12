---
title: "SymPhase: Phase Symbolization for Fast Simulation of Stabilizer Circuits"
description: "DAC 2024 · Fix Quantum Errors to Win BQSKits · SymPhase：面向稳定子电路快速仿真的相位符号化"
tags:
  - "DAC2024"
  - "stabilizer circuit simulation"
  - "phase symbolization"
  - "Pauli faults"
---

# SymPhase: Phase Symbolization for Fast Simulation of Stabilizer Circuits

**中文标题：** SymPhase：面向稳定子电路快速仿真的相位符号化

**所属 Session：** [Fix Quantum Errors to Win BQSKits](index.md) · [DAC 2024](../index.md)

**作者：** Wang Fang, Mingsheng Ying

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a32；[DOI](https://doi.org/10.1145/3649329.3655902)

## 英文摘要

This paper proposes an efficient stabilizer circuit simulation algorithm that only traverses the circuit forward once. We introduce phase symbolization into stabilizer generators, which allows possible Pauli faults in the circuit to be accumulated explicitly as symbolic expressions in the phases of stabilizer generators. This way, the measurement outcomes are also symbolic expressions, and we can sample them by substituting the symbolic variables with concrete values, without traversing the circuit repeatedly. We show how to integrate symbolic phases into the stabilizer tableau and maintain them efficiently using bit-vector encoding. A new data layout of the stabilizer tableau in memory is proposed, which improves the performance of our algorithm (and other stabilizer simulation algorithms based on the stabilizer tableau). We implement our algorithm and data layout in a Julia package named SymPhase.jl, and compare it with Stim, the state-of-the-art simulator, on several benchmarks. We show that SymPhase.jl has superior performance in terms of sampling time, which is crucial for generating a large number of samples for further analysis.

## 中文摘要

本文提出一种高效的稳定子电路仿真算法，仅需对电路进行一次前向遍历。我们在稳定子生成元中引入相位符号化，使电路中可能出现的 Pauli 故障能够以符号表达式的形式显式累积在稳定子生成元的相位中。这样，测量结果也成为符号表达式，我们可以通过将符号变量替换为具体数值来采样，而无需反复遍历电路。我们展示了如何将符号相位集成到稳定子表中，并使用位向量编码高效地维护它们。我们提出了一种新的稳定子表内存数据布局，它提升了我们算法（以及其它基于稳定子表的稳定子仿真算法）的性能。我们在名为 SymPhase.jl 的 Julia 包中实现了我们的算法和数据布局，并在若干基准上与最先进的仿真器 Stim 进行了比较。结果表明，SymPhase.jl 在采样时间方面具有优越性能，而这对于生成大量样本以供进一步分析至关重要。

## 英文关键词

stabilizer circuit simulation ; phase symbolization ; Pauli faults ; stabilizer tableau ; bit-vector encoding

## 中文关键词

稳定子电路仿真；相位符号化；Pauli 故障；稳定子表；位向量编码

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
