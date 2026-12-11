---
title: "Suppressing Correlated Noise in Quantum Computers via Context-Aware Compiling"
description: "ISCA 2024 · Session 3B · 通过上下文感知编译抑制量子计算机中的关联噪声"
tags:
  - "ISCA2024"
  - "quantum error suppression"
  - "compiler"
  - "dynamical decoupling"
---

# Suppressing Correlated Noise in Quantum Computers via Context-Aware Compiling

**中文标题：** 通过上下文感知编译抑制量子计算机中的关联噪声

**所属 Session：** [Session 3B](index.md) · [ISCA 2024](../index.md)

**作者：** Alireza Seif, Haoran Liao, Vinay Tripathi, Kevin Krsulich, Moein Malekakhlagh, Mirko Amico, Petar Jurcevic, Ali Javadi-Abhari

**来源：** ISCA 2024，pp. 310–324；[DOI](https://doi.org/10.1109/ISCA59077.2024.00031)

## 英文摘要

Coherent errors, and especially those that occur in correlation among a set of qubits, are detrimental for large-scale quantum computing. Correlations in noise can occur as a result of spatial and temporal configurations of instructions executing on the quantum processor. In this paper, we perform a detailed experimental characterization of many of these error sources, and theoretically connect them to the physics of superconducting qubits and gate operations. Equipped with this knowledge, we devise compiler strategies to suppress these errors using dynamical decoupling or error compensation into the rest of the circuit. Importantly, these strategies are successful when the context at each layer of computation is taken into account: how qubits are connected, what crosstalk terms exist on the device, and what gates or idle periods occur in that layer. Our context-aware compiler thus suppresses some dominant sources of error, making further error mitigation or error correction substantially less expensive. For example, our experiments show an increase of 18.5% in layer fidelity for a candidate 10-qubit circuit layer compared to context-unaware suppression. Owing to the exponential nature of error mitigation, these improvements due to error suppression translate to several orders of magnitude reduction of sampling overhead for a circuit consisting of a moderate number of layers.

## 中文摘要

相干错误，尤其是那些在一组量子比特之间以关联形式出现的相干错误，对大规模量子计算极为有害。噪声中的关联可能源于量子处理器上执行指令的空间配置与时间配置。本文对其中许多错误来源进行了详细的实验刻画，并在理论上将它们与超导量子比特以及门操作的物理机理联系起来。凭借这些认识，我们设计了编译器策略：利用动态去耦合（dynamical decoupling）或错误补偿（error compensation）将这些错误抑制到电路的其余部分之中。重要的是，只有当计算每一层的上下文都被纳入考量时，这些策略才会取得成功：量子比特之间如何连接、器件上存在哪些串扰项（crosstalk terms），以及该层中出现哪些门或空闲时段。我们的上下文感知编译器由此抑制了一些主导性的错误来源，使进一步的错误缓解（error mitigation）或错误纠正（error correction）的代价大幅降低。例如，实验表明，与不考虑上下文的抑制方式相比，一个候选的 10 量子比特电路层在层保真度（layer fidelity）上提升了 18.5%。由于错误缓解具有指数性质，这些由错误抑制带来的改进，对于一个由中等数量层构成的电路而言，可转化为采样开销数个数量级的下降。

## 英文关键词

quantum error suppression; compiler; dynamical decoupling; error compensation

## 中文关键词

量子错误抑制；编译器；动态去耦合；错误补偿

[返回 Session 3B](index.md) · [ISCA 2024 主页](../index.md)
