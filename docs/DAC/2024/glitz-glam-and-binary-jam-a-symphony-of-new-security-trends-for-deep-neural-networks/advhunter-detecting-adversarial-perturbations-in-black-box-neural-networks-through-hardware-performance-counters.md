---
title: "AdvHunter: Detecting Adversarial Perturbations in Black-Box Neural Networks through Hardware Performance Counters"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · AdvHunter：通过硬件性能计数器检测黑盒神经网络中的对抗扰动"
tags:
  - "DAC2024"
  - "Adversarial examples"
  - "Hardware performance counters"
  - "Black-box neural networks"
---

# AdvHunter: Detecting Adversarial Perturbations in Black-Box Neural Networks through Hardware Performance Counters

**中文标题：** AdvHunter：通过硬件性能计数器检测黑盒神经网络中的对抗扰动

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Manaar Alam, Michail Maniatakos

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a184；[DOI](https://doi.org/10.1145/3649329.3655682)

## 英文摘要

The paper introduces AdvHunter, a novel strategy to detect adversarial examples (AEs) in Deep Neural Networks (DNNs). AdvHunter operates effectively in practical black-box scenarios, where only hard-label query access is available, a situation often encountered with proprietary DNNs. This differentiates it from existing defenses, which usually rely on white-box access or need to be integrated during the training phase - requirements often not feasible with proprietary DNNs. AdvHunter functions by monitoring data flow dynamics within the computational environment during the inference phase of DNNs. It utilizes Hardware Performance Counters to monitor microarchitectural activities and employs principles of Gaussian Mixture Models to detect AEs. Extensive evaluation across various datasets, DNN architectures, and adversarial perturbations demonstrate the effectiveness of AdvHunter.

## 中文摘要

本文介绍 AdvHunter，一种检测深度神经网络（DNN）中对抗样本（AE）的新策略。AdvHunter 在实际黑盒场景中可有效运行，该场景下仅能进行硬标签查询访问，这在专有 DNN 中经常遇到。这使其区别于现有防护方法——后者通常依赖白盒访问或需要在训练阶段集成，而这些要求在专有 DNN 上往往不可行。AdvHunter 通过在 DNN 推理阶段监测计算环境内的数据流动动态来工作。它利用硬件性能计数器监测微架构活动，并采用高斯混合模型的原理来检测对抗样本。跨多种数据集、DNN 架构与对抗扰动的广泛评估证明了 AdvHunter 的有效性。

## 英文关键词

Adversarial examples ; Hardware performance counters ; Black-box neural networks ; Gaussian Mixture Models ; Microarchitectural activities

## 中文关键词

对抗样本；硬件性能计数器；黑盒神经网络；高斯混合模型；微架构活动

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
