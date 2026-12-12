---
title: "Advanced Reinforcement Learning Algorithms to Optimize Design Verification"
description: "DAC 2024 · Learn and Fuzz! · 利用先进强化学习算法优化设计验证"
tags:
  - "DAC2024"
  - "Deep Reinforcement Learning"
  - "Hardware Design Verification"
  - "Deep Deterministic Policy Gradient"
---

# Advanced Reinforcement Learning Algorithms to Optimize Design Verification

**中文标题：** 利用先进强化学习算法优化设计验证

**所属 Session：** [Learn and Fuzz!](index.md) · [DAC 2024](../index.md)

**作者：** Zahra Aref, Rohit Suvarna, Bill Huges, Sandeep Srinivasan, Narayan Mandayam

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a112；[DOI](https://doi.org/10.1145/3649329.3657365)

## 英文摘要

Given the increasing complexity of integrated circuits, the utilization of machine learning in simulation-based hardware design verification (DV) has become crucial to ensure comprehensive coverage of hard-to-hit states. Our paper proposes a deep deterministic policy gradient (DDPG) algorithm combined with prioritized experience replay (PER) to determine the stimulus settings that result in the highest average FIFO depth in a modified exclusive shared invalid (MESI) cache controller architecture. This architecture includes four FIFOs, each corresponding to a distinct CPU. Through extensive experimentation, DDPG coupled with PER (DDPG-PER) proves to be more effective than DDPG with uniform experience replay in enhancing average FIFO depth and coverage within the DV process. Furthermore, our proposed DDPG-PER framework significantly increases the occurrence of higher FIFO depths, thereby addressing the challenges associated with reaching hard-to-hit states in DV. The proposed DDPG-PER and DDPG algorithms also demonstrate a larger average FIFO depth over four CPUs, requiring considerably less execution time than Bayesian Optimization (BO).

## 中文摘要

鉴于集成电路复杂度日益提升，在基于仿真的硬件设计验证（DV）中运用机器学习对于确保全面覆盖难以命中的状态已变得至关重要。本文提出一种深度确定性策略梯度（DDPG）算法与优先经验回放（PER）相结合的方法，用于确定在改进的独占共享无效（MESI）缓存控制器架构中能够获得最高平均 FIFO 深度的激励设置。该架构包含四个 FIFO，每个分别对应一个不同的 CPU。通过大量实验，DDPG 结合 PER（DDPG-PER）被证明比采用均匀经验回放的 DDPG 更有效，能够在 DV 过程中提升平均 FIFO 深度与覆盖率。此外，我们提出的 DDPG-PER 框架显著增加了更高 FIFO 深度出现的频率，从而应对了 DV 中命中难以覆盖状态的挑战。所提出的 DDPG-PER 与 DDPG 算法在四个 CPU 上也展现出更大的平均 FIFO 深度，且所需执行时间远少于贝叶斯优化（BO）。

## 英文关键词

Deep Reinforcement Learning ; Hardware Design Verification ; Deep Deterministic Policy Gradient ; Prioritized Experience Replay ; Functional Coverage

## 中文关键词

深度强化学习；硬件设计验证；深度确定性策略梯度；优先经验回放；功能覆盖率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
