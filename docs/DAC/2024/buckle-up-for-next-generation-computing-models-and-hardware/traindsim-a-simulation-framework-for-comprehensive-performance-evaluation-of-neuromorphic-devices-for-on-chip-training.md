---
title: "TraiNDSim: A Simulation Framework for Comprehensive Performance Evaluation of Neuromorphic Devices for On-Chip Training"
description: "DAC 2024 · Buckle Up for Next Generation Computing Models and Hardware · TraiNDSim：面向片上训练、用于全面评估神经形态器件性能的仿真框架"
tags:
  - "DAC2024"
  - "Neuromorphic Devices"
  - "On-Chip Training"
  - "Conductance Normalization"
---

# TraiNDSim: A Simulation Framework for Comprehensive Performance Evaluation of Neuromorphic Devices for On-Chip Training

**中文标题：** TraiNDSim：面向片上训练、用于全面评估神经形态器件性能的仿真框架

**所属 Session：** [Buckle Up for Next Generation Computing Models and Hardware](index.md) · [DAC 2024](../index.md)

**作者：** Donghyeok Heo, Hyeonsu Bang, Jong Hwan Ko

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a332；[DOI](https://doi.org/10.1145/3649329.3656535)

## 英文摘要

The advancement of neuromorphic devices (NDs) for processing deep neural networks has narrowed the accuracy gap with softwaretrained models. To accurately assess ND performance, reliable simulation frameworks for on-chip training are crucial. However, existing frameworks encounter difficulties accurately reflecting the characteristics of NDs in training simulations. Consequently, we introduce TraiNDSim, a novel framework that comprehensively evaluates the performance of NDs to address these difficulties. Specifically, we propose an advanced conductance normalization strategy called layer-wise normalization, which limits the weight range by taking the initial weight distribution into account. Additionally, our framework integrates three conductance models, notably refining one of the conventional models to depend solely on nonlinearity. Moreover, it features a bi-directional weight representation method with a unique conductance compensation technique. Our comprehensive analysis using TraiNDSim demonstrates its effectiveness in accurately reflecting the impact of ND parameters on training, promising more precise device performance evaluations. Our framework is available at https://github.com/donghyeokheo/TraiNDSim.

## 中文摘要

面向深度神经网络处理的神经形态器件（neuromorphic devices，NDs）的进步，已缩小了其与软件训练模型之间的精度差距。为准确评估 ND 性能，可靠的片上训练仿真框架至关重要。然而，现有框架在训练仿真中难以准确反映 ND 的特性。因此，我们引入 TraiNDSim，一个全面评估 ND 性能的新颖框架，以应对这些困难。具体而言，我们提出一种先进的电导归一化策略，称为逐层归一化（layer-wise normalization），它通过考虑初始权重分布来限制权重范围。此外，我们的框架集成了三种电导模型，特别是对其中一种传统模型进行了改进，使其仅依赖非线性。此外，它还具备采用独特电导补偿技术的双向权重表示方法。使用 TraiNDSim 进行的全面分析表明，它能够有效、准确地反映 ND 参数对训练的影响，从而有望实现更精确的器件性能评估。我们的框架可在 https://github.com/donghyeokheo/TraiNDSim 获取。

## 英文关键词

Neuromorphic Devices ; On-Chip Training ; Conductance Normalization ; Simulation Framework ; Weight Representation

## 中文关键词

神经形态器件；片上训练；电导归一化；仿真框架；权重表示

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
