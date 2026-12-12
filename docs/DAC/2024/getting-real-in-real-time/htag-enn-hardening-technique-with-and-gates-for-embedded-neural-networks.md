---
title: "HTAG-eNN: Hardening Technique with AND Gates for Embedded Neural Networks"
description: "DAC 2024 · Getting Real in Real-Time · HTAG-eNN：面向嵌入式神经网络的基于 AND 门的加固技术"
tags:
  - "DAC2024"
  - "Fault Tolerance"
  - "Optimization"
  - "Protection"
---

# HTAG-eNN: Hardening Technique with AND Gates for Embedded Neural Networks

**中文标题：** HTAG-eNN：面向嵌入式神经网络的基于 AND 门的加固技术

**所属 Session：** [Getting Real in Real-Time](index.md) · [DAC 2024](../index.md)

**作者：** Wilfread Guillemé, Angeliki Kritikakou, Youri Helen, Cedric Killian, Daniel Chillet

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a270；[DOI](https://doi.org/10.1145/3649329.3657329)

## 英文摘要

Embedded Neural Networks (NNs) face significant challenges due to Single-Event Upsets (SEUs), compromising their reliability. To address this challenge, previous works study SEU layers sensitivity of AI models. Contrary to these techniques, remaining at high level, we propose a more accurate analysis, highlighting that, except for the last layer, faults transitioning from 0 to 1 significantly impact classification outcomes. Based on this specific behavior, we propose a simple hardware block able to detect and mitigate the SEU impact. Obtained results show that HTAG protection efficiency is near 96.85% for the LeNet-5 CNN inference model, suitable for an embedded system. This result can be improved with other protection methods for the classification layer. Additionally, it significantly reduces area overhead and critical path compared to existing approaches.

## 中文摘要

嵌入式神经网络（NN）因单粒子翻转（SEU）而面临重大挑战，其可靠性受到损害。为应对这一挑战，已有工作研究了 AI 模型各层的 SEU 敏感性。与这些停留在高层的方法相反，我们提出一种更精确的分析，指出除最后一层以外，由 0 翻转到 1 的故障会显著影响分类结果。基于这一特定行为，我们提出一个简单的硬件模块，能够检测并缓解 SEU 的影响。所得结果表明，对于适合嵌入式系统的 LeNet-5 CNN 推理模型，HTAG 的防护效率接近 96.85%。该结果还可以结合其他针对分类层的防护方法进一步提升。此外，与现有方法相比，它显著降低了面积开销与关键路径。

## 英文关键词

Fault Tolerance ; Optimization ; Protection ; Redundancy ; Robustness

## 中文关键词

容错；优化；防护；冗余；鲁棒性

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
