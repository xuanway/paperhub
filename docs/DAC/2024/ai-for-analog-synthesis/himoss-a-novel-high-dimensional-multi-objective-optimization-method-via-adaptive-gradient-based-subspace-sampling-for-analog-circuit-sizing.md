---
title: "HiMOSS: A Novel High-Dimensional Multi-Objective Optimization Method via Adaptive Gradient-Based Subspace Sampling for Analog Circuit Sizing"
description: "DAC 2024 · AI for Analog Synthesis · HiMOSS：一种通过自适应梯度子空间采样、面向模拟电路尺寸设计的新型高维多目标优化方法"
tags:
  - "DAC2024"
  - "High-Dimensional Multi-Objective Optimization"
  - "Adaptive Subspace Sampling"
  - "Gradient Approximation"
---

# HiMOSS: A Novel High-Dimensional Multi-Objective Optimization Method via Adaptive Gradient-Based Subspace Sampling for Analog Circuit Sizing

**中文标题：** HiMOSS：一种通过自适应梯度子空间采样、面向模拟电路尺寸设计的新型高维多目标优化方法

**所属 Session：** [AI for Analog Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Tianchen Gu, Ruiyu Lyu, Zhaori Bi, Changhao Yan, Fan Yang, Dian Zhou, Tao Cui, Xin Liu, Zaikun Zhang, Xuan Zeng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a233；[DOI](https://doi.org/10.1145/3649329.3657318)

## 英文摘要

This study presents a novel high-dimensional multi-objective optimization method via adaptive gradient-based subspace sampling for analog circuit sizing. To handle constrained multi-objective optimization, we exploit promising regions from a non-crowded Pareto front, with lightweight Bayesian optimization (BO) based on a novel approximate constrained expected hypervolume improvement. This lightweight BO is computational efficient with constant complexity concerning simulation numbers. To tackle high-dimensional challenges, we reduce the effective dimensionality around promising regions by sampling candidates in an adaptive subspace. The subspace is constructed with gradients and previous success steps with their significance decaying over iterations. The gradients are approximated by sparse regression without additional simulations. The experiments on synthetic benchmarks and analog circuits illustrate advantages of the proposed method over Bayesian and evolutionary baselines.

## 中文摘要

本研究提出了一种通过自适应梯度子空间采样、面向模拟电路尺寸设计的新型高维多目标优化方法。为处理带约束的多目标优化，我们从非拥挤的 Pareto 前沿中挖掘有前景的区域，并采用基于新颖的近似约束期望超体积改进（constrained expected hypervolume improvement）的轻量级贝叶斯优化（BO）。该轻量级 BO 的计算复杂度相对于仿真次数保持恒定，因而计算高效。为应对高维挑战，我们通过在自适应子空间中采样候选解，降低有前景区域附近的有效维数。该子空间由梯度与先前的成功步构造，其重要性随迭代而衰减。梯度通过稀疏回归近似获得，无需额外仿真。在合成基准与模拟电路上的实验表明，所提方法相较贝叶斯与进化类基线方法具有优势。

## 英文关键词

High-Dimensional Multi-Objective Optimization ; Adaptive Subspace Sampling ; Gradient Approximation ; Analog Circuit Sizing ; Pareto Front Exploration

## 中文关键词

高维多目标优化；自适应子空间采样；梯度近似；模拟电路尺寸设计；Pareto 前沿探索

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
