---
title: "Accelerating DTCO with a Sample-Efficient Active Learning Framework for TCAD Device Modeling"
description: "DAC 2024 · AI Efficiency From Far Memory to Cross-Platform Performance · 面向 TCAD 器件建模的样本高效主动学习框架加速 DTCO"
tags:
  - "DAC2024"
  - "Active Learning"
  - "TCAD"
  - "DTCO"
---

# Accelerating DTCO with a Sample-Efficient Active Learning Framework for TCAD Device Modeling

**中文标题：** 面向 TCAD 器件建模的样本高效主动学习框架加速 DTCO

**所属 Session：** [AI Efficiency From Far Memory to Cross-Platform Performance](index.md) · [DAC 2024](../index.md)

**作者：** Chanwoo Park, Junghwan Park, Premkumar Vincent, Hyunbo Cho

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a132；[DOI](https://doi.org/10.1145/3649329.3655925)

## 英文摘要

Design-Technology Co-Optimization (DTCO) can be significantly accelerated by employing Neural Compact Models (NCMs). However, the effective deployment of NCMs requires a substantial amount of training data for accurate device modeling. This paper introduces an Active Learning (AL) framework designed to enhance the efficiency of both device modeling and process optimization, particularly addressing the challenges of time-intensive Technology Computer-Aided Design (TCAD) simulations. The framework employs a ranking algorithm that assesses metrics such as the expected variance from the neural tangent kernel (NTK), TCAD simulation time, and the complexity of I-V curves. This strategy considerably reduces the number of required simulations while maintaining high accuracy. Demonstrating the effectiveness of our AL framework, we achieved a 28.5% improvement in MSE within a 30-minute time budget for device modeling, and an 86.7% reduction in the data points required for process optimization of a 51-stage ring oscillator (RO). These results offer a streamlined, adaptable solution for rapid device modeling and process optimization in various DTCO applications.

## 中文摘要

通过采用神经紧凑模型（NCM），设计工艺协同优化（DTCO）可以得到显著加速。然而，NCM 的有效部署需要大量训练数据才能实现精确的器件建模。本文介绍了一个主动学习（AL）框架，旨在提升器件建模和工艺优化的效率，特别针对耗时的技术计算机辅助设计（TCAD）仿真所带来的挑战。该框架采用一种排序算法，评估神经正切核（NTK）的期望方差、TCAD 仿真时间以及 I-V 曲线复杂度等指标。该策略在保持高精度的同时大幅减少了所需的仿真次数。为验证我们 AL 框架的有效性，在器件建模的 30 分钟时间预算内，我们实现了 28.5% 的 MSE 改进；对于 51 级环形振荡器（RO）的工艺优化，所需数据点减少了 86.7%。这些结果为各类 DTCO 应用中的快速器件建模与工艺优化提供了一种精简且适应性强的解决方案。

## 英文关键词

Active Learning ; TCAD ; DTCO ; Neural Compact Model ; Device Modeling

## 中文关键词

主动学习；TCAD；DTCO；神经紧凑模型；器件建模

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
