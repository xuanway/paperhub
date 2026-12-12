---
title: "DNN-Defender: A Victim-Focused In-DRAM Defense Mechanism for Taming Adversarial Weight Attack on DNNs"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · DNN-Defender：一种面向受害者的 DRAM 内防御机制，用于抑制针对 DNN 的对抗性权重攻击"
tags:
  - "DAC2024"
  - "RowHammer"
  - "Bit-flip attack"
  - "In-DRAM defense"
---

# DNN-Defender: A Victim-Focused In-DRAM Defense Mechanism for Taming Adversarial Weight Attack on DNNs

**中文标题：** DNN-Defender：一种面向受害者的 DRAM 内防御机制，用于抑制针对 DNN 的对抗性权重攻击

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Ranyang Zhou, Sabbir Ahmed, Adnan Siraj Rakin, Shaahin Angizi

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a44；[DOI](https://doi.org/10.1145/3649329.3656222)

## 英文摘要

With deep learning deployed in many security-sensitive areas, machine learning security is becoming progressively important. Recent studies demonstrate attackers can exploit system-level techniques exploiting the RowHammer vulnerability of DRAM to deterministically and precisely flip bits in Deep Neural Networks (DNN) model weights to affect inference accuracy. The existing defense mechanisms are software-based, such as weight reconstruction requiring expensive training overhead or performance degradation. On the other hand, generic hardware-based victim-/aggressor-focused mechanisms impose expensive hardware overheads and preserve the spatial connection between victim and aggressor rows. In this paper, we present the first DRAM-based victim-focused defense mechanism tailored for quantized DNNs, named DNN-Defender that leverages the potential of in-DRAM swapping to withstand the targeted bit-flip attacks with a priority protection mechanism. Our results indicate that DNN-Defender can deliver a high level of protection downgrading the performance of targeted RowHammer attacks to a random attack level. In addition, the proposed defense has no accuracy drop on CIFAR-10 and ImageNet datasets without requiring any software training or incurring hardware overhead.

## 中文摘要

随着深度学习被部署到许多安全敏感领域，机器学习安全正日益重要。近期研究表明，攻击者可利用系统级技术，借助 DRAM 的 RowHammer 漏洞，确定性地、精确地翻转深度神经网络（DNN）模型权重中的位，从而影响推理精度。现有的防御机制基于软件，例如权重重建，但需要昂贵的训练开销或导致性能下降。另一方面，通用的以受害者/攻击者为中心的硬件机制会带来昂贵的硬件开销，并保留受害者行与攻击者行之间的空间关联。本文提出首个针对量化 DNN 定制的基于 DRAM 的以受害者为中心的防御机制，名为 DNN-Defender，它利用 DRAM 内交换的潜力，配合优先级保护机制来抵御有针对性的位翻转攻击。结果表明，DNN-Defender 能提供高水平保护，将定向 RowHammer 攻击的性能降至随机攻击的水平。此外，所提出的防御在 CIFAR-10 与 ImageNet 数据集上无精度下降，且无需任何软件训练，也不产生硬件开销。

## 英文关键词

RowHammer ; Bit-flip attack ; In-DRAM defense ; Quantized DNNs ; Victim-focused protection

## 中文关键词

RowHammer；位翻转攻击；DRAM 内防御；量化 DNN；以受害者为中心的保护

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
