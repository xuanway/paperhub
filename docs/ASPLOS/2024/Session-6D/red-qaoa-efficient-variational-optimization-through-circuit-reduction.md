---
title: "Red-QAOA: Efficient Variational Optimization through Circuit Reduction"
description: "ASPLOS 2024 · Session 6D · Red-QAOA：通过线路约简实现高效变分优化"
tags:
  - "ASPLOS2024"
  - "Quantum Approximate Optimization Algorithm"
  - "graph reduction"
  - "simulated annealing"
---

# Red-QAOA: Efficient Variational Optimization through Circuit Reduction

**中文标题：** Red-QAOA：通过线路约简实现高效变分优化

**所属 Session：** [Session 6D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Meng Wang, Bo Fang, Ang Li, Prashant J. Nair

**来源：** ASPLOS 2024 第 2 卷，pp. 980–998；[DOI](https://doi.org/10.1145/3620665.3640363)

## 英文摘要

The Quantum Approximate Optimization Algorithm (QAOA) addresses combinatorial optimization challenges by converting inputs to graphs. However, the optimal parameter searching process of QAOA is greatly affected by noise. Larger problems yield bigger graphs, requiring more qubits and making their outcomes highly noise-sensitive. This paper introduces Red-QAOA, leveraging energy landscape concentration via a simulated annealing-based graph reduction. Red-QAOA creates a smaller (distilled) graph with nearly identical parameters to the original graph. The distilled graph produces a smaller quantum circuit and thus reduces noise impact. At the end of the optimization, Red-QAOA employs the parameters from the distilled graph on the original graph and continues the parameter search on the original graph. Red-QAOA outperforms state-of-the-art Graph Neural Network (GNN)-based pooling techniques on 3200 real-world problems. Red-QAOA reduced node and edge counts by 28% and 37%, respectively, with a mean square error of only 2%.

## 中文摘要

量子近似优化算法（QAOA）通过将输入转换为图来应对组合优化挑战。然而，QAOA 的最优参数搜索过程受噪声影响很大。问题越大，图就越大，所需量子比特越多，其结果对噪声也就高度敏感。本文提出 Red-QAOA，通过基于模拟退火的图约简来利用能量景观集中现象。Red-QAOA 创建一个更小（蒸馏）的图，其参数与原始图几乎相同。蒸馏后的图生成更小的量子线路，从而降低噪声影响。在优化结束时，Red-QAOA 将蒸馏图的参数用于原始图，并在原始图上继续参数搜索。Red-QAOA 在 3200 个真实问题上优于最先进的基于图神经网络（GNN）的池化技术。Red-QAOA 将节点数与边数分别减少 28% 与 37%，均方误差仅为 2%。

## 英文关键词

Quantum Approximate Optimization Algorithm ; graph reduction ; simulated annealing ; combinatorial optimization ; variational optimization

## 中文关键词

量子近似优化算法；图约简；模拟退火；组合优化；变分优化

[返回 Session 6D](index.md) · [ASPLOS 2024 主页](../index.md)