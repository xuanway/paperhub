---
title: "Knowing The Spec to Explore The Design via Transformed Bayesian Optimization"
description: "DAC 2024 · HLS & Emerging Techniques for Synthesis · 知规格以探设计：基于变换贝叶斯优化的方法"
tags:
  - "DAC2024"
  - "Design Space Exploration (DSE)"
  - "Bayesian Optimization"
  - "Gaussian Process Model"
---

# Knowing The Spec to Explore The Design via Transformed Bayesian Optimization

**中文标题：** 知规格以探设计：基于变换贝叶斯优化的方法

**所属 Session：** [HLS & Emerging Techniques for Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Donger Luo, Qi Sun, Xinheng Li, Chen BAI, Bei Yu, Hao Geng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a138；[DOI](https://doi.org/10.1145/3649329.3658262)

## 英文摘要

AI chip scales expediently in the large language models (LLMs) era. In contrast, the existing chip design space exploration (DSE) methods, aimed at discovering optimal yet often infeasible or unproduceable Pareto-front designs, are hindered by neglect of design specifications. In this paper, we propose a novel Spec-driven transformed Bayesian optimization framework to find expected optimal RISC-V SoC architecture designs for LLM tasks. The highlights of our framework lie in a tailored transformed Gaussian process (GP) model prioritizing specified target metrics and a customized acquisition function (EHRM) in multi-objective optimization. Extensive experiments on large-scale RISC-V SoC architecture design explorations for LLMs, such as Transformer, BERT, and GPT-1, demonstrate that our method not only can effectively find the design according to QoR values from the spec, but also outperforms 34.59% in ADRS over state-of-the-art approach with only 66.67% runtime overhead.

## 中文摘要

在大型语言模型（LLM）时代，AI 芯片规模迅速扩张。与之相对，现有的芯片设计空间探索（DSE）方法致力于发现最优但往往不可行或无法量产的最优 Pareto 前沿设计，由于忽视了设计规格而受到制约。本文提出一种新颖的规格驱动（Spec-driven）变换贝叶斯优化框架，用于为 LLM 任务寻找期望的最优 RISC-V SoC 架构设计。我们框架的亮点在于一个量身定制的变换高斯过程（GP）模型，它优先考虑所指定的目标指标，以及在多目标优化中定制的采集函数（EHRM）。针对 Transformer、BERT 和 GPT-1 等 LLM 任务的大规模 RISC-V SoC 架构设计空间探索的广泛实验表明，我们的方法不仅能够依据规格中的 QoR 值有效找到设计，而且在仅增加 66.67% 运行时间开销的情况下，在 ADRS 指标上优于最先进方法 34.59%。

## 英文关键词

Design Space Exploration (DSE) ; Bayesian Optimization ; Gaussian Process Model ; RISC-V SoC Architecture ; Acquisition Function

## 中文关键词

设计空间探索（DSE）；贝叶斯优化；高斯过程模型；RISC-V SoC 架构；采集函数

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
