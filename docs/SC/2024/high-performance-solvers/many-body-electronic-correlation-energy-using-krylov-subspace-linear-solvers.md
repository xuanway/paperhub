---
title: "Many-Body Electronic Correlation Energy using Krylov Subspace Linear Solvers"
description: "SC 2024 · High-Performance Solvers · 基于 Krylov 子空间线性求解器的多体电子关联能计算"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Linear Algebra"
---

# Many-Body Electronic Correlation Energy using Krylov Subspace Linear Solvers

**中文标题：** 基于 Krylov 子空间线性求解器的多体电子关联能计算

**所属 Session：** [High-Performance Solvers](index.md) · [SC 2024](../index.md)

**作者：** Shikhar Shah, Boqin Zhang, Hua Huang, John E. Pask, Phanish Suryanarayana, Edmond Chow

**来源：** SC 2024，pp. 946–960；[DOI](https://doi.org/10.1109/SC41406.2024.00066)

## 英文摘要

This paper presents the formulation and implementation of a high performance algorithm to compute the many-body electronic correlation energy via the random-phase approximation within density functional theory. Our approach circumvents computational inefficiencies inherent in direct approaches which exhibit quartic scaling with respect to system size. Our formulation requires solving block linear systems whose coefficient matrices are complex symmetric; these systems are of widely-varying numerical difficulty. We develop a short-term recurrence block Krylov subspace solver for these systems and leverage a dynamic block size selection to mitigate load imbalances. This selection balances the increased cost per linear solver iteration with a reduction in the number of iterations for slowly-converging systems. Numerical experiments show that our implementation exhibits good parallel scalability, achieves faster solution times than direct approaches on even the smallest chemical system tested, and scales to larger systems and processor counts due to its cubic scaling and greater computational locality.

## 中文摘要

本文提出了在密度泛函理论框架内通过随机相位近似计算多体电子关联能的高性能算法的公式化表述与实现。我们的方法规避了直接方法固有的计算低效问题，后者的计算量随体系规模呈四阶标度增长。我们的公式化方法需要求解系数矩阵为复对称的块线性系统；这些系统的数值难度差异很大。我们为这些系统开发了一种短递推块 Krylov 子空间求解器，并利用动态块大小选择来缓解负载不均衡。这种选择在每次线性求解器迭代成本增加与收敛缓慢系统迭代次数减少之间取得平衡。数值实验表明，我们的实现具有良好的并行可扩展性，即使在所测试的最小化学体系上也比直接方法获得更快的求解时间，并且由于其三次标度增长和更好的计算局部性，可扩展到更大体系和更多处理器数量。

## 英文关键词

computational chemistry, density functional theory, iterative methods, linear systems

## 中文关键词

计算化学；密度泛函理论；迭代方法；线性系统

[返回 High-Performance Solvers](index.md) · [SC 2024 主页](../index.md)
