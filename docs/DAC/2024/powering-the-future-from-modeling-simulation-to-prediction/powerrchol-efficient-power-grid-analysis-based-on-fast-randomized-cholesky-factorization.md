---
title: "PowerRChol: Efficient Power Grid Analysis Based on Fast Randomized Cholesky Factorization"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · PowerRChol：基于快速随机化 Cholesky 分解的高效电源网格分析"
tags:
  - "DAC2024"
  - "power grid analysis"
  - "randomized Cholesky factorization"
  - "iterative solvers"
---

# PowerRChol: Efficient Power Grid Analysis Based on Fast Randomized Cholesky Factorization

**中文标题：** PowerRChol：基于快速随机化 Cholesky 分解的高效电源网格分析

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Zhiqiang Liu, Wenjian Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a190；[DOI](https://doi.org/10.1145/3649329.3657308)

## 英文摘要

Efficient power grid analysis is critical in modern VLSI design. It is computationally challenging because it requires solving large linear equations with millions of unknowns. Iterative solvers are more scalable, but their performance relies on preconditioners. Existing preconditioning approaches suffer from either high construction cost or slow convergence rate, both resulting in unsatisfactory total solution time. In this work, we propose an efficient power grid simulator based on fast randomized Cholesky factorization, named PowerRChol. We first propose a randomized Cholesky factorization algorithm with provable linear-time complexity. Then we propose a randomized factorization oriented matrix reordering approach. Experimental results on large-scale power grids demonstrate the superior efficiency of PowerRChol over existing iterative solvers, showing 1.51X, 1.93X and 3.64X speedups on average over the original RChol [3], feGRASS [11] and AMG [14] based PCG solvers, respectively. For instance, a power grid matrix with 60 million nodes and 260 million nonzeros can be solved (at a 1E-6 accuracy level) in 148 seconds on a single CPU core.

## 中文摘要

高效的电源网格分析在现代 VLSI 设计中至关重要。由于需要求解具有数百万未知量的大型线性方程组，该任务在计算上极具挑战。迭代求解器更具可扩展性，但其性能依赖预条件子。现有预处理方法要么构建成本高，要么收敛速度慢，均导致总求解时间不能令人满意。在本工作中，我们提出一种基于快速随机化 Cholesky 分解的高效电源网格仿真器，名为 PowerRChol。我们首先提出一种具有可证明线性时间复杂度的随机化 Cholesky 分解算法。随后，我们提出一种面向随机化分解的矩阵重排序方法。在大规模电源网格上的实验结果表明，PowerRChol 相较现有迭代求解器具有显著优越的效率，相对于原始的 RChol [3]、feGRASS [11] 与 AMG [14] 的 PCG 求解器，平均分别实现 1.51X、1.93X 与 3.64X 的加速。例如，一个具有 6000 万（60 million）个节点、2.6 亿（260 million）个非零元的电源网格矩阵，可在单颗 CPU 核上于 148 秒内完成求解（达到 1E-6 的精度水平）。

## 英文关键词

power grid analysis ; randomized Cholesky factorization ; iterative solvers ; matrix reordering ; preconditioners

## 中文关键词

电源网格分析；随机化 Cholesky 分解；迭代求解器；矩阵重排序；预条件子

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
