---
title: "HyCiM: A Hybrid Computing-in-Memory QUBO Solver for General Combinatorial Optimization Problems with Inequality Constraints"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · HyCiM：面向带不等式约束的通用组合优化问题的混合存内计算 QUBO 求解器"
tags:
  - "DAC2024"
  - "QUBO solver"
  - "inequality constraints"
  - "hybrid computing-in-memory"
---

# HyCiM: A Hybrid Computing-in-Memory QUBO Solver for General Combinatorial Optimization Problems with Inequality Constraints

**中文标题：** HyCiM：面向带不等式约束的通用组合优化问题的混合存内计算 QUBO 求解器

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Yu Qian, Zeyu Yang, Kai Ni, Alptekin Vardar, Thomas Kämpfe, Xunzhao Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a241；[DOI](https://doi.org/10.1145/3649329.3655989)

## 英文摘要

Computationally challenging combinatorial optimization problems (COPs) play a fundamental role in various applications. To tackle COPs, many Ising machines and Quadratic Unconstrained Binary Optimization (QUBO) solvers have been proposed, which typically involve direct transformation of COPs into Ising models or equivalent QUBO forms (D-QUBO). However, when addressing COPs with inequality constraints, this D-QUBO approach introduces numerous extra auxiliary variables, resulting in a substantially larger search space, increased hardware costs, and reduced solving efficiency. In this work, we propose HyCiM, a novel hybrid computing-in-memory (CiM) based QUBO solver framework, designed to overcome aforementioned challenges. The proposed framework consists of (i) an innovative transformation method (first to our known) that converts COPs with inequality constraints into an inequality-QUBO form, thus eliminating the need of expensive auxiliary variables and associated calculations; (ii) "inequality filter", a ferroelectric FET (FeFET)-based CiM circuit that accelerates the inequality evaluation, and filters out infeasible input configurations; (iii) a FeFET-based CiM annealer that is capable of approaching global solutions of COPs via iterative QUBO computations within a simulated annealing process. The evaluation results show that HyCiM drastically narrows down the search space, eliminating 2100 to 22536 infeasible input configurations compared to the conventional D-QUBO approach. Consequently, the narrowed search space, reduced to 2100 feasible input configurations, leads to a substantial hardware area overhead reduction, ranging from 88.06% to 99.96%. Additionally, HyCiM consistently exhibits a high solving efficiency, achieving a remarkable average success rate of 98.54%, whereas D-QUBO implementatoin shows only 10.75%.

## 中文摘要

计算上颇具挑战性的组合优化问题（COP）在各类应用中发挥着基础性作用。为求解 COP，人们提出了许多伊辛机和二次无约束二值优化（QUBO）求解器，它们通常将 COP 直接转换为伊辛模型或等价的 QUBO 形式（D-QUBO）。然而，在处理带不等式约束的 COP 时，这种 D-QUBO 方法会引入大量额外的辅助变量，造成搜索空间显著增大、硬件成本上升以及求解效率下降。在本工作中，我们提出 HyCiM，一种新颖的基于混合存内计算（CiM）的 QUBO 求解器框架，旨在克服上述挑战。所提出的框架包括：（i）一种创新的变换方法（据我们所知为首个），将有不等式约束的 COP 转换为不等式-QUBO 形式，从而无需昂贵的辅助变量及相关计算；（ii）“不等式过滤器”，一种基于铁电 FET（FeFET）的 CiM 电路，用于加速不等式评估并滤除不可行的输入配置；（iii）一种基于 FeFET 的 CiM 退火器，能够在模拟退火过程中通过迭代 QUBO 计算逼近 COP 的全局解。评估结果表明，与传统的 D-QUBO 方法相比，HyCiM 大幅缩小了搜索空间，消除了 2100 至 22536 个不可行输入配置。因此，缩小至 2100 个可行输入配置的搜索空间带来了显著的硬件面积开销降低，降幅从 88.06% 到 99.96%。此外，HyCiM 始终展现出高求解效率，取得了 98.54% 的显著平均成功率，而 D-QUBO 实现仅显示出 10.75%。

## 英文关键词

QUBO solver ; inequality constraints ; hybrid computing-in-memory ; FeFET annealer ; search space reduction

## 中文关键词

QUBO 求解器；不等式约束；混合存内计算；FeFET 退火器；搜索空间缩减

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
