---
title: "An In-Memory Computing Accelerator with Reconfigurable Dataflow for Multi-Scale Vision Transformer with Hybrid Topology"
description: "DAC 2024 · Memories Are Smarter than Ever Before · 面向混合拓扑多尺度视觉 Transformer 的可重构数据流存内计算加速器"
tags:
  - "DAC2024"
  - "In-Memory Computing Accelerator"
  - "Vision Transformer"
  - "Multi-Head Attention"
---

# An In-Memory Computing Accelerator with Reconfigurable Dataflow for Multi-Scale Vision Transformer with Hybrid Topology

**中文标题：** 面向混合拓扑多尺度视觉 Transformer 的可重构数据流存内计算加速器

**所属 Session：** [Memories Are Smarter than Ever Before](index.md) · [DAC 2024](../index.md)

**作者：** Zhiyuan Chen, Yufei Ma, Keyi Li, Yifan Jia, Guoxiang Li, Meng Wu, Tianyu Jia, Le Ye, Ru Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a245；[DOI](https://doi.org/10.1145/3649329.3658244)

## 英文摘要

Transformer models equipped with multi-head attention (MHA) mechanism have demonstrated promise in computer vision (CV) tasks, i.e., vision transformers (ViTs). Nevertheless, the lack of inductive bias in ViTs leads to substantial computational and storage requirements, hindering their deployment on resource-constrained edge devices. To this end, multi-scale hybrid models are proposed to take the advantages of both transformers and convolutional neural networks (CNNs). However, existing domain-specific architectures focus on the optimization of either convolution or MHA at the expense of flexibility. In this work, an in-memory computing (IMC) accelerator is proposed to efficiently accelerate ViTs with hybrid MHA and convolution topology by introducing pipeline reordering. SRAM-based digital IMC macro is utilized to mitigate memory access bottleneck, while avoiding analog non-ideality. The reconfigurable processing engines and interconnections are investigated to enable the adaptable mapping of both convolution and MHA. Under typical workloads, experimental results exhibit that our proposed IMC architecture delivers 2.20× to 2.52× speedup and 40.6% to 74.8% energy reduction compared with the baseline design.

## 中文摘要

配备多头注意力（MHA）机制的 Transformer 模型在计算机视觉（CV）任务中已展现出前景，即视觉 Transformer（ViT）。然而，ViT 缺乏归纳偏置，导致巨大的计算与存储需求，阻碍其在资源受限的边缘设备上部署。为此，人们提出了多尺度混合模型，以兼具 Transformer 与卷积神经网络（CNN）的优势。然而，现有领域专用架构仅侧重于卷积或 MHA 其中之一进行优化，牺牲了灵活性。在本工作中，我们提出一种存内计算（IMC）加速器，通过引入流水重排序，高效加速具有 MHA 与卷积混合拓扑的 ViT。采用基于 SRAM 的数字 IMC 宏单元以缓解访存瓶颈，同时避免模拟非理想性。我们研究了可重构处理引擎与互连结构，以实现卷积与 MHA 两者的可适配映射。在典型工作负载下，实验结果表明，与基线设计相比，我们提出的 IMC 架构带来 2.20× 至 2.52× 的加速以及 40.6% 至 74.8% 的能耗降低。

## 英文关键词

In-Memory Computing Accelerator ; Vision Transformer ; Multi-Head Attention ; Reconfigurable Dataflow ; SRAM Digital IMC

## 中文关键词

存内计算加速器；视觉 Transformer；多头注意力；可重构数据流；SRAM 数字 IMC

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
