---
title: "Every Failure Is A Lesson: Utilizing All Failure Samples To Deliver Tuning-Free Efficient Yield Evaluation"
description: "DAC 2024 · SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield · 每一次失败都是一课：利用全部失败样本实现免调优的高效良率评估"
tags:
  - "DAC2024"
  - "Yield Estimation"
  - "Importance Sampling"
  - "Norm Minimization"
---

# Every Failure Is A Lesson: Utilizing All Failure Samples To Deliver Tuning-Free Efficient Yield Evaluation

**中文标题：** 每一次失败都是一课：利用全部失败样本实现免调优的高效良率评估

**所属 Session：** [SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield](index.md) · [DAC 2024](../index.md)

**作者：** Wei Xing, Yanfang Liu, Weijian Fan, Lei He

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a166；[DOI](https://doi.org/10.1145/3649329.3657381)

## 英文摘要

Yield estimation and optimization have become increasingly important for circuit design as technology nodes scale down. Simple yet well-established minimal norm importance sampling (MNIS) still serves as an industrial standard due to its robustness and reliability. In this study, we generalize the classic MNIS and propose Every Failure Is A Lesson (EFIAL) to utilize every failure sample (instead of one in MNIS) to construct the proposal distribution. EFIAL is completely tuning-free and the update computation complexity is only O(𝑀) (𝑀 is the number of failure samples) by utilizing the blessing of dimensionality. The idea of EFIAL is then extended to the state-of-the-art (SOTA) pre-sampling method, onion sampling, to significantly boost efficiency, by up to 9.08x (4.68x on average). Extensive evaluations against SOTA yield estimation methods reveal that EFIAL achieves a speedup of up to 13.54x (5.16x on average) and an accuracy improvement of up to 24.91%.

## 中文摘要

随着技术节点不断缩小，良率评估与优化对电路设计变得愈发重要。简单却成熟的最小范数重要性采样（MNIS）因其鲁棒性与可靠性，仍是工业界的标准方法。在本研究中，我们对经典的 MNIS 进行推广，提出「每一次失败都是一课」（EFIAL）方法，利用每一个失败样本（而非 MNIS 中的单个样本）来构造提议分布。EFIAL 完全无需调优，并且借助维度的福音，更新计算复杂度仅为 O(𝑀)（𝑀 为失败样本数）。EFIAL 的思想随后被扩展到最先进（SOTA）的预采样方法——洋葱采样（onion sampling），从而显著提升效率，最高达 9.08 倍（平均 4.68 倍）。针对 SOTA 良率评估方法的大量评估表明，EFIAL 实现了最高 13.54 倍（平均 5.16 倍）的加速，以及最高 24.91% 的精度提升。

## 英文关键词

Yield Estimation ; Importance Sampling ; Norm Minimization ; Onion Sampling ; Proposal Distribution

## 中文关键词

良率评估；重要性采样；范数最小化；洋葱采样；提议分布

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
