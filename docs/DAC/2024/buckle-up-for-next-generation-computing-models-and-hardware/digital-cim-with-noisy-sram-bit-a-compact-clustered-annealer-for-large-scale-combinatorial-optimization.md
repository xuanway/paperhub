---
title: "Digital CIM with Noisy SRAM Bit: A Compact Clustered Annealer for Large-Scale Combinatorial Optimization"
description: "DAC 2024 · Buckle Up for Next Generation Computing Models and Hardware · 采用含噪 SRAM 位的数字存内计算：面向大规模组合优化的紧凑型聚类退火器"
tags:
  - "DAC2024"
  - "Digital Computing-in-Memory"
  - "SRAM Process Variation"
  - "Ising Annealer"
---

# Digital CIM with Noisy SRAM Bit: A Compact Clustered Annealer for Large-Scale Combinatorial Optimization

**中文标题：** 采用含噪 SRAM 位的数字存内计算：面向大规模组合优化的紧凑型聚类退火器

**所属 Session：** [Buckle Up for Next Generation Computing Models and Hardware](index.md) · [DAC 2024](../index.md)

**作者：** Anni Lu, Junmo Lee, Yuan-Chun Luo, Hai Li, Ian Young, Shimeng Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a78；[DOI](https://doi.org/10.1145/3649329.3655673)

## 英文摘要

—Combinatorial optimization problems (COP) are NP-hard and intractable to solve using conventional computing. The Ising model-based annealer has gained increasing attention recently due to its efficiency and speed in finding approximate solutions. However, Ising solvers for travelling salesman problems (TSP) usually suffer from a scalability issue due to quadratically increasing number of spins. In this paper, we propose a digital computing-in-memory (CIM) based clustered annealer to solve tens of thousands of city-scale TSP with only a few mega-byte (MB) of static random access memory (SRAM), using hierarchical clustering to solve input sparsity and digital CIM flexibility to solve weight sparsity. The intrinsic process variations between SRAM devices are utilized to generate the noisy bit errors during pseudo-read under reduced supply voltage, realizing the annealing process. The design space of cluster size and programmability is explored to understand the trade-offs of solution quality and hardware cost, for TSP scale ranging from 3080 to 85900 cities. The proposed design speeds up the convergence by >109× with <25% solution quality overhead compared with the CPU baseline. The comparison with state-of-the-art scalable annealers shows a >1013× improvement on functionally normalized area and power.

## 中文摘要

组合优化问题（Combinatorial optimization problems，COP）是 NP 难的，使用传统计算难以求解。基于 Ising 模型的退火器近来因其在寻找近似解方面的效率与速度而受到越来越多的关注。然而，用于旅行商问题（travelling salesman problems，TSP）的 Ising 求解器通常因自旋（spin）数量随规模平方增长而面临可扩展性问题。本文提出一种基于数字存内计算（computing-in-memory，CIM）的聚类退火器，仅使用数兆字节（MB）的静态随机存取存储器（SRAM）即可求解数万城市规模的 TSP，其中利用层次聚类应对输入稀疏性，利用数字 CIM 的灵活性应对权重稀疏性。SRAM 器件之间固有的工艺偏差被用来在降低供电电压下的伪读（pseudo-read）过程中产生含噪位错误，从而实现退火过程。针对 3080 至 85900 个城市规模的 TSP，我们探索了簇大小与可编程性的设计空间，以理解解质量与硬件成本之间的权衡。与 CPU 基线相比，所提设计在解质量开销小于 25% 的情况下将收敛速度提升超过 109×。与最先进的可扩展退火器相比，在功能归一化的面积与功耗上取得超过 1013× 的改进。

## 英文关键词

Digital Computing-in-Memory ; SRAM Process Variation ; Ising Annealer ; Combinatorial Optimization ; Travelling Salesman Problem

## 中文关键词

数字存内计算；SRAM 工艺偏差；Ising 退火器；组合优化；旅行商问题

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
