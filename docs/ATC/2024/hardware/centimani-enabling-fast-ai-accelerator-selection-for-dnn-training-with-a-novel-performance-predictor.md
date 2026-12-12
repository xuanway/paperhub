---
title: "Centimani: Enabling Fast AI Accelerator Selection for DNN Training with a Novel Performance Predictor"
description: "ATC 2024 · Hardware · Centimani：借助新颖性能预测器实现 DNN 训练的快速 AI 加速器选型"
tags:
  - "ATC2024"
  - "AI accelerator selection"
  - "DNN training"
  - "performance predictor"
---

# Centimani: Enabling Fast AI Accelerator Selection for DNN Training with a Novel Performance Predictor

**中文标题：** Centimani：借助新颖性能预测器实现 DNN 训练的快速 AI 加速器选型

**所属 Session：** [Hardware](index.md) · [ATC 2024](../index.md)

**作者：** Zhen Xie, Murali Emani, Xiaodong Yu, Dingwen Tao, Xin He, Pengfei Su, Keren Zhou, Venkatram Vishwanath

**来源：** ATC 2024，pp. 1203–1222；[官方页面](https://www.usenix.org/conference/atc24/presentation/xie)

## 英文摘要

For an extended period, graphics processing units (GPUs) have stood as the exclusive choice for training deep neural network (DNN) models. Over time, to serve the growing demands in a more targeted manner, various artificial intelligence-specific hardware, referred to as AI accelerators, have been vigorously developed, aiming to provide more efficient DNN acceleration solutions. However, sufficient solutions are also heterogeneous and thus introduce complexities in accelerator selection. Given a DNN model and a training objective, such as throughput or price-performance ratio, it remains challenging to arrive at the optimal decision among many options due to high reimplementation costs and unexpected performance. To tackle this challenge, we propose Centimani, a performance predictor that accurately and rapidly predicts DNN training throughput on various AI accelerators, thereby facilitating the accelerator selection process. To achieve this goal, we first analyze typical AI accelerators and draw observations that abstract AI accelerator designs and guide our performance modeling approach. In particular, we construct a memory estimation model and decoupled performance models to select the most appropriate batch size and predict the execution time of DNN training. We validate our approach by applying Centimani to six common DNN models on four typical AI accelerators. Results show that Centimani predicts the throughput with an average accuracy of 93.1% on singledevice training and 90.4% on multiple-device training, thus the optimal accelerator corresponding to the user's training objective can be obtained.

## 中文摘要

长期以来，图形处理单元（GPU）一直是训练深度神经网络（DNN）模型的唯一选择。随着时间推移，为更有针对性地满足日益增长的需求，各种被称为 AI 加速器的专用人工智能硬件被大力发展，旨在提供更高效的 DNN 加速方案。然而，这些充足的方案同时也是异构的，从而给加速器选型带来复杂性。给定一个 DNN 模型和一个训练目标（例如吞吐或性价比），由于重新实现成本高昂且性能不可预期，在众多选项中做出最优决策仍然困难。为应对这一挑战，我们提出 Centimani，一个性能预测器，能够准确且快速地预测 DNN 训练在各种 AI 加速器上的吞吐，从而促进加速器选型过程。为实现这一目标，我们首先分析了典型的 AI 加速器，并得出若干观察，用以抽象 AI 加速器的设计并指导我们的性能建模方法。特别是，我们构建了一个内存估计模型与解耦的性能模型，用于选择最合适的批大小并预测 DNN 训练的执行时间。我们通过将 Centimani 应用于四种典型 AI 加速器上的六个常见 DNN 模型来验证该方法。结果表明，Centimani 在单设备训练上以平均 93.1% 的准确率、在多设备训练上以 90.4% 的准确率预测吞吐，从而可以获得对应用户训练目标的最优加速器。

## 英文关键词

AI accelerator selection ; DNN training ; performance predictor ; memory estimation model ; decoupled performance models

## 中文关键词

AI 加速器选型；DNN 训练；性能预测器；内存估计模型；解耦性能模型

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
