---
title: "RecFlex: Enabling Feature Heterogeneity-Aware Optimization for Deep Recommendation Models with Flexible Schedules"
description: "SC 2024 · GPU Optimizations for ML · RecFlex：利用灵活调度实现深度推荐模型的特征异构感知优化"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Cloud Computing"
---

# RecFlex: Enabling Feature Heterogeneity-Aware Optimization for Deep Recommendation Models with Flexible Schedules

**中文标题：** RecFlex：利用灵活调度实现深度推荐模型的特征异构感知优化

**所属 Session：** [GPU Optimizations for ML](index.md) · [SC 2024](../index.md)

**作者：** Zaifeng Pan, Zhen Zheng, Feng Zhang, Bing Xie, Ruofan Wu, Shaden Smith, Chuanjie Liu, Olatunji Ruwase, Xiaoyong Du, Yufei Ding

**来源：** SC 2024，pp. 643–657；[DOI](https://doi.org/10.1109/SC41406.2024.00047)

## 英文摘要

Industrial recommendation models typically involve numerous feature fields. The embedding computation workloads are heterogeneous across these fields, thus requiring varied optimal code schedules. While existing solutions apply basic fusion optimization for embedding operations, they inefficiently treat all feature fields with identical schedules, leading to suboptimal performance. In this paper, we introduce RecFlex, which generates fused kernels with distinct schedules for different feature fields. RecFlex employs the interference-aware schedule tuner to tune schedules and the heterogeneous schedule fusion compiler to generate fused kernels, addressing two major challenges. To determine optimal schedules of different feature fields within the fused kernel, RecFlex proposes a two-stage interference-simulated tuning strategy. To handle dynamic workloads that challenge tuning and fusion, RecFlex combines compile-time schedule tuning with runtime kernel thread mapping. RecFlex surpasses state-of-the-art libraries and compilers, achieving average speedups of 2.64×, 20.77×, and 11.31× over TorchRec, HugeCTR, and RECom, respectively. RecFlex is publicly available at https://github.com/PanZaifeng/RecFlex.

## 中文摘要

工业推荐模型通常涉及众多特征域。这些特征域上的嵌入计算负载是异构的，因而需要多样化的最优代码调度。尽管现有解决方案对嵌入操作应用了基本的融合优化，但它们以相同的调度处理所有特征域，效率低下，导致性能次优。本文提出 RecFlex，它为不同特征域生成具有不同调度的融合内核。RecFlex 采用干扰感知调度调优器来调优调度，并采用异构调度融合编译器来生成融合内核，从而应对两大挑战。为了确定融合内核内不同特征域的最优调度，RecFlex 提出一种两阶段干扰模拟调优策略。为处理给调优与融合带来挑战的动态负载，RecFlex 将编译期调度调优与运行期内核线程映射相结合。RecFlex 超越了最先进的库和编译器，相较 TorchRec、HugeCTR 和 RECom 分别取得平均 2.64×、20.77× 和 11.31× 的加速。RecFlex 已在 https://github.com/PanZaifeng/RecFlex 公开。

## 英文关键词

recommender system, machine learning compiler

## 中文关键词

推荐系统；机器学习编译器

[返回 GPU Optimizations for ML](index.md) · [SC 2024 主页](../index.md)
