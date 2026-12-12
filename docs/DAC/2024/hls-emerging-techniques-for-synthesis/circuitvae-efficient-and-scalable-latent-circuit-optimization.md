---
title: "CircuitVAE: Efficient and Scalable Latent Circuit Optimization"
description: "DAC 2024 · HLS & Emerging Techniques for Synthesis · CircuitVAE：高效且可扩展的隐空间电路优化"
tags:
  - "DAC2024"
  - "Circuit Optimization"
  - "Variational Autoencoder"
  - "Computation Graph Embedding"
---

# CircuitVAE: Efficient and Scalable Latent Circuit Optimization

**中文标题：** CircuitVAE：高效且可扩展的隐空间电路优化

**所属 Session：** [HLS & Emerging Techniques for Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Jialin Song, Aidan Swope, Robert Kirby, Rajarshi Roy, Saad Godil, Jonathan Raiman, Bryan Catanzaro

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a302；[DOI](https://doi.org/10.1145/3649329.3656543)

## 英文摘要

CircuitVAE: Efficient and Scalable Latent Circuit Optimization JIALIN SONG∗, NVIDIA AIDAN SWOPE†∗, Harmonic ROBERT KIRBY, NVIDIA RAJARSHI ROY, NVIDIA SAAD GODIL†, Hippocratic AI JONATHAN RAIMAN, NVIDIA BRYAN CATANZARO, NVIDIA Automatically designing fast and space-efficient digital circuits is challenging because circuits are discrete, must exactly implement the desired logic, and are costly to simulate. We address these challenges with CircuitVAE, a search algorithm that embeds computation graphs in a continuous space and optimizes a learned surrogate of physical simulation by gradient descent. By carefully controlling overfitting of the simulation surrogate and ensuring diverse exploration, our algorithm is highly sample-efficient, yet gracefully scales to large problem instances and high sample budgets. We test CircuitVAE by designing binary adders across a large range of sizes, IO timing constraints, and sample budgets. Our method excels at designing large circuits, where other algorithms struggle: compared to reinforcement learning and genetic algorithms, CircuitVAE typically finds 64-bit adders which are smaller and faster using less than half the sample budget. We also find CircuitVAE can design state-of-the-art adders in a real-world chip, demonstrating that our method can outperform commercial tools in a realistic setting.

## 中文摘要

自动设计快速且节省空间的数字电路具有挑战性，因为电路是离散的、必须精确实现所需逻辑，并且仿真代价高昂。我们以 CircuitVAE 应对这些挑战，该搜索算法将计算图嵌入连续空间，并通过梯度下降优化物理仿真的学习型代理模型（surrogate）。通过仔细控制仿真代理模型的过拟合并确保多样化的探索，我们的算法具有很高的样本效率，同时能够优雅地扩展到大规模问题实例与高样本预算。我们通过在大量尺寸、IO 时序约束和样本预算下设计二进制加法器来测试 CircuitVAE。我们的方法在大型电路设计上表现优异，而这正是其他算法的短板：与强化学习和遗传算法相比，CircuitVAE 通常能在不到一半的样本预算下找到更小更快的 64 位加法器。我们还发现 CircuitVAE 能够为真实芯片设计出最先进的加法器，表明我们的方法在真实场景中可超越商业工具。

## 英文关键词

Circuit Optimization ; Variational Autoencoder ; Computation Graph Embedding ; Gradient Descent Search ; Binary Adder Design

## 中文关键词

电路优化；变分自编码器；计算图嵌入；梯度下降搜索；二进制加法器设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
