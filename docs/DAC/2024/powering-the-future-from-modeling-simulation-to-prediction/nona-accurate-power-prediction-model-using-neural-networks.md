---
title: "Nona: Accurate Power Prediction Model Using Neural Networks"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · Nona：使用神经网络的精确功耗预测模型"
tags:
  - "DAC2024"
  - "Neural network"
  - "power"
  - "prediction"
---

# Nona: Accurate Power Prediction Model Using Neural Networks

**中文标题：** Nona：使用神经网络的精确功耗预测模型

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Sun Choi, Chanho Park, Euijun Kim, William Song

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a38；[DOI](https://doi.org/10.1145/3649329.3655668)

## 英文摘要

This paper proposes a neural-network-based power model, Nona, that accurately predicts the power consumption of heterogeneous CPUs on a commercial mobile device. With aggressive on-device power management in action, it becomes increasingly challenging to make accurate power predictions for diverse applications. To overcome the limitations of the existing power models based on linear regression, Nona uses a lightweight neural network with a small number of performance monitoring counters (PMCs) chosen from a system analysis and a loss function designed for power prediction. Experiments on Google Pixel 6 show that Nona has a 3.4% average prediction error, improving on prior work by 2.6x.

## 中文摘要

本文提出一种基于神经网络的功耗模型 Nona，可在商用移动设备上准确预测异构 CPU 的功耗。在激进的设备端功耗管理机制运行的情况下，为多样化应用做出准确功耗预测变得日益具有挑战性。为克服现有基于线性回归的功耗模型的局限，Nona 使用一个轻量级神经网络，其输入为根据系统分析选出的少量性能监控计数器（PMC），并采用专为功耗预测设计的损失函数。在 Google Pixel 6 上的实验表明，Nona 的平均预测误差为 3.4%，相较先前工作提升了 2.6x。

## 英文关键词

Neural network ; power ; prediction ; hardware measurement ; performance monitoring counters

## 中文关键词

神经网络；功耗；预测；硬件测量；性能监控计数器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
