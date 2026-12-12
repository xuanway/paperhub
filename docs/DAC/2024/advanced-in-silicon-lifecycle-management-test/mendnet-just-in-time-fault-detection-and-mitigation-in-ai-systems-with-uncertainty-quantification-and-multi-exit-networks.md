---
title: "MENDNet: Just-in-time Fault Detection and Mitigation in AI Systems with Uncertainty Quantification and Multi-Exit Networks"
description: "DAC 2024 · Advanced in Silicon Lifecycle Management & Test · MENDNet：基于不确定性量化与多出口网络的 AI 系统即时故障检测与缓解"
tags:
  - "DAC2024"
  - "just-in-time fault detection"
  - "multi-exit neural networks"
  - "uncertainty quantification"
---

# MENDNet: Just-in-time Fault Detection and Mitigation in AI Systems with Uncertainty Quantification and Multi-Exit Networks

**中文标题：** MENDNet：基于不确定性量化与多出口网络的 AI 系统即时故障检测与缓解

**所属 Session：** [Advanced in Silicon Lifecycle Management & Test](index.md) · [DAC 2024](../index.md)

**作者：** Shamik Kundu, Mirazul Haque, Sanjay Das, Wei Yang, Kanad Basu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a247；[DOI](https://doi.org/10.1145/3649329.3656506)

## 英文摘要

Hardware faults in AI accelerators, particularly in accelerator memory, can alter pre-trained deep neural network parameters, leading to errors that compromise performance. To address this, just-intime (JIT) fault detection and mitigation are crucial. However, existing fault detection/mitigation approaches, either interrupt continuous execution or introduce significant latency, making them less ideal for JIT implementation. To circumvent this issue, this paper explores uncertainty quantification in deep neural networks as a means of facilitating an efficient and novel fault detection approach in AI accelerators. Furthermore, in order to mitigate the impact of such faults, we propose MENDNet, which leverages the properties of multi-exit neural networks, coupled with the proposed uncertainty quantification framework. By tuning the confidence threshold for inference in each exit and leveraging the energy-based uncertainty quantification metric, MENDNet can make accurate predictions even in the presence of faults in the accelerator. When evaluated on state-of-the-art network-dataset configurations and with multiple fault rate-fault position combinations, our proposed approach furnishes up to 80.42% improvement in accuracy over a traditional DNN implementation, thereby instilling the reliability of the AI accelerator in mission mode.

## 中文摘要

AI 加速器中的硬件故障，尤其是加速器存储器中的故障，可能改变预训练的深度神经网络参数，导致错误并损害性能。为应对这一问题，即时（JIT）故障检测与缓解至关重要。然而，现有的故障检测/缓解方法要么会中断连续执行，要么会引入显著的延迟，使其不太适合 JIT 实现。为规避这一问题，本文探索深度神经网络中的不确定性量化，作为在 AI 加速器中促成一种高效且新颖的故障检测手段的方式。此外，为缓解此类故障的影响，我们提出了 MENDNet，它利用多出口神经网络的性质，并结合所提出的不确定性量化框架。通过调节每个出口处推理的置信度阈值并借助基于能量的不确定性量化指标，MENDNet 即使在加速器存在故障的情况下也能做出准确预测。在最先进的网络-数据集配置以及多种故障率-故障位置组合下进行评估时，我们提出的方法相较传统 DNN 实现最高可带来 80.42% 的准确率提升，从而增强了 AI 加速器在任务执行模式下的可靠性。

## 英文关键词

just-in-time fault detection ; multi-exit neural networks ; uncertainty quantification ; AI accelerator reliability ; fault mitigation

## 中文关键词

即时故障检测；多出口神经网络；不确定性量化；AI 加速器可靠性；故障缓解

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
