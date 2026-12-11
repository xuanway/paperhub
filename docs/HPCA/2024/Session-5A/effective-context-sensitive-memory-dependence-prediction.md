---
title: "Effective Context-Sensitive Memory Dependence Prediction"
description: "HPCA 2024 · Microarchitecture"
tags:
  - "HPCA2024"
  - "Microarchitecture"
---

# Effective Context-Sensitive Memory Dependence Prediction

**作者：** Sebastian S. Kim（University of Wisconsin-Madison）；Alberto Ros（University of Murcia）

**会议：** HPCA 2024，pp. 515–527；[DOI](https://doi.org/10.1109/HPCA57654.2024.00045)

---

## 中文标题

高效的情境敏感内存依赖预测

## 英文摘要

Memory dependence prediction is a fundamental technique to increase instruction- and memory-level parallelism in out-of-order processors, which are crucial for high performance. However, over the years, the performance gap of state-of-the-art memory dependence predictors with respect to an ideal predictor has grown due to the increase of the pipeline width, reaching up to 6% for modern architectures. State-of-the-art predictors brace context sensitivity, however, not-well-adjusted history lengths lead to loss of accuracy and high storage requirements. This work proposes PHAST, a novel context-sensitive memory dependence predictor that identifies for each load the minimum history length necessary to provide precise predictions. Our key observation is that for each load, it suffices to identify the youngest conflicting store and the path between them. This observation is proven empirically using an unlimited budget version of PHAST, which performs close to an ideal predictor with a 0.47% gap. Through cycle-accurate simulation of the SPEC CPU 2017 suite, we show that a 14.5KB implementation of PHAST falls 1.50% behind an ideal predictor. Compared to the top-performing state-of-the-art predictors, PHAST achieves average speedups of 5.05% (up to 39.7%), 1.29% (up to 22.0%), and 3.04% (up to 38.2%) with respect to an 18.5KB StoreSets, a 19KB NoSQ, and a 38.6 MDP-TAGE, respectively. This stems from a considerable misprediction reduction, ranging between 62.5% and 70.0%, on average.

## 中文摘要

内存依赖预测是提升乱序处理器指令级与内存级并行度的基础技术，而这些并行度对高性能至关重要。然而多年来，随着流水线宽度增加，最先进的内存依赖预测器与理想预测器之间的性能差距不断拉大，在现代架构上已达 6%。现有先进预测器采用情境敏感性，但历史长度设置不当会带来精度损失与高存储需求。本工作提出 PHAST——一种新颖的情境敏感内存依赖预测器，它为每次加载识别出提供精确预测所需的最小历史长度。我们的关键观察是：对每次加载而言，只需识别出最年轻的冲突存储以及二者之间的路径即可。该观察通过一个不限预算版本的 PHAST 得到实证验证，其性能与理想预测器仅差 0.47%。通过对 SPEC CPU 2017 套件的周期精确仿真，我们表明 14.5KB 的 PHAST 实现与理想预测器仅相差 1.50%。与表现最佳的几个先进预测器相比，PHAST 相对 18.5KB 的 StoreSets、19KB 的 NoSQ 与 38.6 的 MDP-TAGE 分别取得平均 5.05%（最高 39.7%）、1.29%（最高 22.0%）与 3.04%（最高 38.2%）的加速。这源于误预测数量的大幅减少，平均降幅在 62.5% 至 70.0% 之间。

## 英文关键词

Memory Dependence Prediction; Microarchitecture

## 中文关键词

内存依赖预测；微架构

[返回 Session 5A](index.md) · [HPCA 2024 主页](../index.md)
