---
title: "NOFIS: Normalizing Flow for Rare Circuit Failure Analysis"
description: "DAC 2024 · Predict and Optimize: From Yield Estimation to Natural Language Layout Customization · NOFIS：用于稀有电路失效分析的归一化流"
tags:
  - "DAC2024"
  - "Rare circuit failure"
  - "importance sampling"
  - "normalizing flows"
---

# NOFIS: Normalizing Flow for Rare Circuit Failure Analysis

**中文标题：** NOFIS：用于稀有电路失效分析的归一化流

**所属 Session：** [Predict and Optimize: From Yield Estimation to Natural Language Layout Customization](index.md) · [DAC 2024](../index.md)

**作者：** Zhengqi Gao, Dinghuai Zhang, Luca Daniel, Duane Boning

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a279；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Accurate estimation of rare failure occurrence probability is crucial for ensuring the proper and reliable functioning of integrated circuits (ICs). Conventional Monte Carlo methods are inefficient, demanding an exorbitant number of samples to achieve reliable estimates. Inspired by the exact sampling capabilities of normalizing flows, we revisit this problem and propose normalizing flow assisted importance sampling, termed NOFIS. NOFIS first learns a sequence of proposal distributions associated with predefined nested subset events by minimizing KL divergence losses. Next, it estimates the rare event probability by utilizing importance sampling in conjunction with the last proposal. The efficacy of our NOFIS method is substantiated through comprehensive qualitative visualizations, affirming the optimality of the learned proposal distribution, as well as 10 quantitative experiments, which highlight NOFIS's superior accuracy over baseline approaches.

## 中文摘要

准确估计稀有失效发生概率对于确保集成电路（IC）正常且可靠地工作至关重要。传统蒙特卡洛方法效率低下，需要数量过大的样本才能获得可靠估计。受归一化流（normalizing flow）精确采样能力的启发，我们重新审视这一问题，并提出归一化流辅助的重要性采样方法，称为 NOFIS。NOFIS 首先通过最小化 KL 散度损失，学习一系列与预定义嵌套子集事件相关联的建议分布。随后，它利用重要性采样并结合最后一个建议分布来估计稀有事件概率。我们通过全面的定性可视化验证了 NOFIS 方法的有效性，确认了所学建议分布的最优性，并通过 10 项定量实验突显了 NOFIS 相较基线方法更为优越的精度。

## 英文关键词

Rare circuit failure ; importance sampling ; normalizing flows ; KL divergence ; rare event probability

## 中文关键词

稀有电路失效；重要性采样；归一化流；KL 散度；稀有事件概率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
