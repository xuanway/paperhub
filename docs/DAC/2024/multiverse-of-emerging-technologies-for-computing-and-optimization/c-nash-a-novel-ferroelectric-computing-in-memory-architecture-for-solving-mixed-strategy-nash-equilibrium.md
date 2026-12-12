---
title: "C-Nash: A Novel Ferroelectric Computing-in-Memory Architecture for Solving Mixed Strategy Nash Equilibrium"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · C-Nash：一种用于求解混合策略纳什均衡的新型铁电存内计算架构"
tags:
  - "DAC2024"
  - "Nash equilibrium solving"
  - "ferroelectric computing-in-memory"
  - "MAX-QUBO form"
---

# C-Nash: A Novel Ferroelectric Computing-in-Memory Architecture for Solving Mixed Strategy Nash Equilibrium

**中文标题：** C-Nash：一种用于求解混合策略纳什均衡的新型铁电存内计算架构

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Yu Qian, Kai Ni, Thomas Kämpfe, Cheng Zhuo, Xunzhao Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a226；[DOI](https://doi.org/10.1145/3649329.3655988)

## 英文摘要

The concept of Nash equilibrium (NE), pivotal within game theory, has garnered widespread attention across numerous industries. However, verifying the existence of NE poses a significant computational challenge, classified as an NP-complete problem. Recent advancements introduced several quantum Nash solvers aimed at identifying pure strategy NE solutions (i.e., binary solutions) by integrating slack terms into the objective function, commonly referred to as slack-quadratic unconstrained binary optimization (S-QUBO). However, incorporation of slack terms into the quadratic optimization results in changes of the objective function, which may cause incorrect solutions. Furthermore, these quantum solvers only identify a limited subset of pure strategy NE solutions, and fail to address mixed strategy NE (i.e., decimal solutions), leaving many solutions undiscovered. In this work, we propose C-Nash, a novel ferroelectric computing-in-memory (CiM) architecture that can efficiently handle both pure and mixed strategy NE solutions. The proposed architecture consists of (i) a transformation method that converts quadratic optimization into a MAX-QUBO form without introducing additional slack variables, thereby avoiding objective function changes; (ii) a ferroelectric FET (FeFET) based bi-crossbar structure for storing payoff matrices and accelerating the core vector-matrixvector (VMV) multiplications of QUBO form; (iii) A winner-takes-all (WTA) tree implementing the MAX form and a two-phase based simulated annealing (SA) logic for searching NE solutions. Evaluations show that C-Nash has up to 68.6% increase in the success rate for identifying NE solutions, finding all pure and mixed NE solutions rather than only a portion of pure NE solutions, compared to D-Wave based quantum approaches. Moreover, C-Nash boasts a reduction up to 157.9X/79.0X in time-to-solutions compared to D-Wave 2000 Q6 and D-Wave Advantage 4.1, respectively.

## 中文摘要

纳什均衡（NE）概念在博弈论中居于核心地位，已在众多行业中受到广泛关注。然而，验证 NE 的存在性构成一项重大的计算挑战，被归类为 NP 完全问题。近期的进展引入了若干量子纳什求解器，旨在通过将松弛项整合进目标函数来识别纯策略 NE 解（即二值解），这通常被称为松弛-二次无约束二值优化（S-QUBO）。然而，将松弛项纳入二次优化会改变目标函数，可能导致错误的解。此外，这些量子求解器仅能识别纯策略 NE 解中的一个有限子集，且无法处理混合策略 NE（即小数解），从而使许多解未被发现。在本工作中，我们提出 C-Nash，一种新颖的铁电存内计算（CiM）架构，能够高效处理纯策略和混合策略 NE 解。所提出的架构包括：（i）一种将二次优化转换为 MAX-QUBO 形式而不引入额外松弛变量的变换方法，从而避免目标函数改变；（ii）一种基于铁电 FET（FeFET）的双交叉阵列结构，用于存储收益矩阵并加速 QUBO 形式的核心向量-矩阵-向量（VMV）乘法；（iii）一个实现 MAX 形式的赢者通吃（WTA）树，以及用于搜索 NE 解的两阶段模拟退火（SA）逻辑。评估表明，与基于 D-Wave 的量子方法相比，C-Nash 在识别 NE 解的成功率上最高提升 68.6%，能够找到全部纯策略与混合策略 NE 解，而不只是纯策略 NE 解的一部分。此外，与 D-Wave 2000 Q6 和 D-Wave Advantage 4.1 相比，C-Nash 在求解时间上分别最多缩短 157.9X/79.0X。

## 英文关键词

Nash equilibrium solving ; ferroelectric computing-in-memory ; MAX-QUBO form ; FeFET bi-crossbar ; simulated annealing

## 中文关键词

纳什均衡求解；铁电存内计算；MAX-QUBO 形式；FeFET 双交叉阵列；模拟退火

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
