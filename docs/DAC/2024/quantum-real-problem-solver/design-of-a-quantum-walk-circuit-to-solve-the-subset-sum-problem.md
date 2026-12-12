---
title: "Design of a Quantum Walk Circuit to Solve the Subset-sum Problem"
description: "DAC 2024 · Quantum Real Problem Solver · 求解子集和问题的量子行走电路设计"
tags:
  - "DAC2024"
  - "Quantum walks"
  - "Subset-sum"
  - "Johnson graph"
---

# Design of a Quantum Walk Circuit to Solve the Subset-sum Problem

**中文标题：** 求解子集和问题的量子行走电路设计

**所属 Session：** [Quantum Real Problem Solver](index.md) · [DAC 2024](../index.md)

**作者：** Giacomo Lancellotti, Simone Perriello, Alessandro Barenghi, Gerardo Pelosi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a298；[DOI](https://doi.org/10.1145/3649329.3657337)

## 英文摘要

Search algorithms based on quantum walks have emerged as a promising approach to solve computational problems across various domains, including combinatorial optimization, and cryptography. Stating a generic search problem in terms of a (quantum) search over a graph makes the efficiency of the algorithmic method depend on the structure of the graph itself. In this work, we propose a complete implementation of a quantum walk search on Johnson graphs, speeding up the solution of the subset-sum problem. We provide a detailed design of each sub-circuit, quantifying their cost in terms of gate number, depth, and width. We compare our solution against a Grover quantum search, showing a reduction of the Tcount and T-depth for practically solvable problems. The proposed design provides a building block for the construction of efficient quantum search algorithms that can be modelled on Johnson graphs, filling the gap with the existing theoretical complexity analyses.

## 中文摘要

基于量子行走的搜索算法已成为在各领域（包括组合优化与密码学）求解计算问题的一种有前景的方法。将一般搜索问题表述为（量子）图上的搜索，会使算法方法的效率取决于图本身的结构。在本工作中，我们提出一种在 Johnson 图上进行量子行走搜索的完整实现，加速了子集和问题的求解。我们给出了每个子电路的详细设计，并以门数量、深度与宽度量化其代价。我们将我们的方案与 Grover 量子搜索进行比较，表明对于实际可求解的问题，T-count 与 T-depth 均有降低。所提出的设计为构建可在 Johnson 图上建模的高效量子搜索算法提供了构建块，弥补了与现有理论复杂度分析之间的差距。

## 英文关键词

Quantum walks ; Subset-sum ; Johnson graph ; Grover algorithm ; T-depth

## 中文关键词

量子行走；子集和；Johnson 图；Grover 算法；T-depth

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
