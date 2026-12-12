---
title: "Fermihedral: On the Optimal Compilation for Fermion-to-Qubit Encoding"
description: "ASPLOS 2024 · Session 9D · Fermihedral：面向费米子到量子比特编码的最优编译"
tags:
  - "ASPLOS2024"
  - "Quantum Computing"
  - "Fermion-to-Qubit Encoding"
  - "Formal Methods"
---

# Fermihedral: On the Optimal Compilation for Fermion-to-Qubit Encoding

**中文标题：** Fermihedral：面向费米子到量子比特编码的最优编译

**所属 Session：** [Session 9D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yuhao Liu, Shize Che, Junyu Zhou, Yunong Shi, Gushu Li

**来源：** ASPLOS 2024 第 3 卷，pp. 382–397；[DOI](https://doi.org/10.1145/3620666.3651371)

## 英文摘要

This paper introduces Fermihedral, a compiler framework focusing on discovering the optimal Fermion-to-qubit encoding for targeted Fermionic Hamiltonians. Fermion-to-qubit encoding is a crucial step in harnessing quantum computing for efficient simulation of Fermionic quantum systems. Utilizing Pauli algebra, Fermihedral redefines complex constraints and objectives of Fermion-to-qubit encoding into a Boolean Satisfiability problem which can then be solved with high-performance solvers. To accommodate larger-scale scenarios, this paper proposed two new strategies that yield approximate optimal solutions mitigating the overhead from the exponentially large number of clauses. Evaluation across diverse Fermionic systems highlights the superiority of Fermihedral, showcasing substantial reductions in implementation costs, gate counts, and circuit depth in the compiled circuits. Real-system experiments on IonQ’s device affirm its effectiveness, notably enhancing simulation accuracy.

## 中文摘要

本文介绍 Fermihedral，一个专注于为目标费米子哈密顿量寻找最优费米子到量子比特编码的编译器框架。费米子到量子比特编码是利用量子计算高效模拟费米子量子系统的关键一步。借助 Pauli 代数，Fermihedral 将费米子到量子比特编码的复杂约束与目标重新表述为布尔可满足性问题，进而可用高性能求解器求解。为适应更大规模的场景，本文提出两种新策略，可给出近似最优解，从而缓解子句数量指数增长带来的开销。在多种费米子系统上的评估凸显了 Fermihedral 的优越性，在编译后的线路中显著降低了实现开销、门数与线路深度。在 IonQ 设备上的真实系统实验证实了其有效性，尤其提升了模拟精度。

## 英文关键词

Quantum Computing ; Fermion-to-Qubit Encoding ; Formal Methods ; Boolean Satisfiability

## 中文关键词

量子计算；费米子到量子比特编码；形式化方法；布尔可满足性

[返回 Session 9D](index.md) · [ASPLOS 2024 主页](../index.md)