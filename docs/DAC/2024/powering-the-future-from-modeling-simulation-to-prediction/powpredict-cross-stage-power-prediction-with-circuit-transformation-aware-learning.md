---
title: "PowPrediCT: Cross-Stage Power Prediction with Circuit-Transformation-Aware Learning"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · PowPrediCT：具有电路变换感知学习的跨阶段功耗预测"
tags:
  - "DAC2024"
  - "power prediction"
  - "placement stage"
  - "circuit transformations"
---

# PowPrediCT: Cross-Stage Power Prediction with Circuit-Transformation-Aware Learning

**中文标题：** PowPrediCT：具有电路变换感知学习的跨阶段功耗预测

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Yufan Du, Zizheng Guo, Xun Jiang, Zhuomin Chai, Yuxiang Zhao, Yibo Lin, Runsheng Wang, Ru Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a36；[DOI](https://doi.org/10.1145/3649329.3657349)

## 英文摘要

Accurate and efficient power analysis at early VLSI design stages is critical for effective power optimization. It is a promising yet challenging task to model the circuit power at early design stages, especially during placement with the clock tree and final signal routing unavailable. Additionally, optimization-induced circuit transformations like circuit restructuring and gate sizing can invalidate fine-grained power supervision. Addressing these difficulties, we introduce the first circuit-transformation-aware power prediction model at placement stage with robust generalization capabilities. Our technology includes a dedicated clock tree model and an innovative train-and-calibrate scheme that effectively integrates topological and layout features. Compared to the cutting-edge commercial IC engine Innovus, we have significantly reduced the cross-stage power analysis error between placement and detailed routing.

## 中文摘要

在 VLSI 设计早期阶段进行准确且高效的功耗分析对于有效的功耗优化至关重要。在早期设计阶段对电路功耗建模，尤其是在时钟树与最终信号布线尚不可用的布局阶段，是一项有前景但具挑战性的任务。此外，电路重构与门尺寸调整等由优化引起的电路变换会使细粒度功耗监督失效。针对这些困难，我们引入了首个具有稳健泛化能力的布局阶段电路变换感知功耗预测模型。我们的技术包括专用的时钟树模型以及一种创新性的训练—校准方案，可有效整合拓扑与布局特征。与前沿商用 IC 引擎 Innovus 相比，我们显著降低了布局阶段与详细布线阶段之间的跨阶段功耗分析误差。

## 英文关键词

power prediction ; placement stage ; circuit transformations ; clock tree model ; cross-stage analysis

## 中文关键词

功耗预测；布局阶段；电路变换；时钟树模型；跨阶段分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
