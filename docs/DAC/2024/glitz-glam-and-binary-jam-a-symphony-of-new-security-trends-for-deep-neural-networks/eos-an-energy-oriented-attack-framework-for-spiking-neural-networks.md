---
title: "EOS: An Energy-Oriented Attack Framework for Spiking Neural Networks"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · EOS：面向脉冲神经网络的能耗导向攻击框架"
tags:
  - "DAC2024"
  - "Spiking neural networks"
  - "Energy-oriented attack"
  - "Row Hammer"
---

# EOS: An Energy-Oriented Attack Framework for Spiking Neural Networks

**中文标题：** EOS：面向脉冲神经网络的能耗导向攻击框架

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Ning Yang, Fangxin Liu, Zongwu Wang, Haomin Li, Zhuoran Song, Songwen Pei

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a58；[DOI](https://doi.org/10.1145/3649329.3655981)

## 英文摘要

Spiking neural networks (SNNs) are emerging as energy-efficient alternatives to traditional artificial neural networks (ANNs). Their event-driven information processing significantly reduces computational demands while maintaining competitive performance. However, as SNNs are increasingly deployed in edge devices, security concerns have emerged. While significant research efforts have been dedicated to addressing the security vulnerabilities stemming from malicious input, often referred to as adversarial examples, the security of SNN parameters remains relatively unexplored. This work introduces a novel attack methodology for SNNs known as Energy-Oriented SNN attack (EOS). EOS is designed to increase the energy consumption of SNNs through the malicious manipulation of binary bits within their memory systems (i.e., DRAM), where neuronal information is stored. The key insight of EOS lies in the observation that energy consumption in SNN implementations is intricately linked to spiking activity. The bit-flip operation, the well-known Row Hammer technique, is employed in EOS. It achieves this by identifying the most robust neurons in the SNN based on the spiking activity, particularly those related to the firing threshold, which is stored as binary bits in memory. EOS employs a combination of spiking activity analysis and a progressive search strategy to pinpoint the target neurons for bit-flip attacks. The primary objective is to incrementally increase the energy consumption of the SNN while ensuring that accuracy remains intact. With the implementation of EOS, successful attacks on SNNs can lead to an average of 43% energy increase with no drop in accuracy.

## 中文摘要

脉冲神经网络（SNN）正逐渐成为传统人工神经网络（ANN）的节能替代方案。其事件驱动的信息处理在保持有竞争力的性能的同时，显著降低了计算需求。然而，随着 SNN 越来越多地部署于边缘设备，安全问题也随之浮现。尽管已有大量研究工作致力于应对源自恶意输入（通常称为对抗样本）的安全漏洞，SNN 参数的安全性仍相对鲜有探索。本工作提出一种针对 SNN 的新颖攻击方法，称为能耗导向 SNN 攻击（EOS）。EOS 通过在存储神经元信息的存储系统（即 DRAM）中恶意操纵二进制位，来提升 SNN 的能耗。EOS 的关键洞见在于观察到 SNN 实现中的能耗与脉冲活动密切相关。EOS 采用了位翻转操作，即著名的 Row Hammer 技术。它通过基于脉冲活动识别 SNN 中最鲁棒的神经元来实现这一点，特别是那些与发放阈值相关的神经元——该阈值以二进制位形式存储在内存中。EOS 结合脉冲活动分析与渐进式搜索策略，来定位用于位翻转攻击的目标神经元。其主要目标是逐步提升 SNN 的能耗，同时确保精度保持不变。在采用 EOS 的情况下，对 SNN 的成功攻击可导致平均 43% 的能耗增加，而精度没有下降。

## 英文关键词

Spiking neural networks ; Energy-oriented attack ; Row Hammer ; Bit-flip attack ; Spiking activity

## 中文关键词

脉冲神经网络（SNN）；能耗导向攻击；Row Hammer；位翻转攻击；脉冲活动

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
