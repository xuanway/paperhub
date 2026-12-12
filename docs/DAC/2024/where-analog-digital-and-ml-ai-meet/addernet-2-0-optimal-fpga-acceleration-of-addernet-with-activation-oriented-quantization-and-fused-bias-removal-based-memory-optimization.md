---
title: "AdderNet 2.0: Optimal FPGA Acceleration of AdderNet with Activation-Oriented Quantization and Fused Bias Removal based Memory Optimization"
description: "DAC 2024 · Where Analog, Digital, and ML/AI Meet! · AdderNet 2.0：基于面向激活量化与融合偏置消除内存优化的 AdderNet 最优 FPGA 加速"
tags:
  - "DAC2024"
  - "AdderNet"
  - "activation-oriented quantization"
  - "fused bias removal"
---

# AdderNet 2.0: Optimal FPGA Acceleration of AdderNet with Activation-Oriented Quantization and Fused Bias Removal based Memory Optimization

**中文标题：** AdderNet 2.0：基于面向激活量化与融合偏置消除内存优化的 AdderNet 最优 FPGA 加速

**所属 Session：** [Where Analog, Digital, and ML/AI Meet!](index.md) · [DAC 2024](../index.md)

**作者：** Yunxiang Zhang, Omar Kailani, Wenfeng Zhao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a311；[DOI](https://doi.org/10.1145/3649329.3658487)

## 英文摘要

Convolutional neural networks (CNNs) are computationally demanding due to expensive Multiply-ACcumulate (MAC) operations. Emerging neural network models, such as AdderNet, exploit efficient arithmetic alternatives like sum-of-absolute-difference (SAD) operations to replace the costly MAC operations, while still achieving competitive model accuracy as the CNN counterparts. Nevertheless, existing AdderNet accelerators still face critical implementation challenges to achieve maximal hardware and energy efficiency. This paper presents AdderNet 2.0, an algorithm-hardware co-design framework featuring a novel Activation-Oriented Quantization (AOQ) strategy, a Fused Bias Removal (FBR) scheme for on-chip feature memory bitwidth reduction, and optimal PE designs to improve the overall resource utilization towards optimal AdderNet accelerator designs. Multiple AdderNet 2.0 accelerator design variants were implemented on Xilinx KV-260 FPGA. Experimental results show that the INT6 AdderNet 2.0 accelerators achieve significant hardware resource and energy savings when compared to prior CNN and AdderNet designs.

## 中文摘要

卷积神经网络（CNN）因昂贵的乘累加（Multiply-ACcumulate，MAC）运算而对算力需求很高。诸如 AdderNet 之类的新兴神经网络模型采用高效的算术替代方案，例如绝对差之和（sum-of-absolute-difference，SAD）运算来替代开销高昂的 MAC 运算，同时仍能达到与 CNN 相当的模型准确率。然而，现有 AdderNet 加速器在实现最大硬件与能效方面仍面临关键的实现挑战。本文提出了 AdderNet 2.0，一个算法-硬件协同设计框架，其特点包括一种新颖的面向激活量化（Activation-Oriented Quantization，AOQ）策略、一种用于降低片上特征存储器位宽的融合偏置消除（Fused Bias Removal，FBR）方案，以及优化的处理单元（PE）设计，从而提升整体资源利用率，趋向最优的 AdderNet 加速器设计。多种 AdderNet 2.0 加速器设计变体已在 Xilinx KV-260 FPGA 上实现。实验结果表明，与先前的 CNN 与 AdderNet 设计相比，INT6 AdderNet 2.0 加速器实现了显著的硬件资源与能耗节省。

## 英文关键词

AdderNet ; activation-oriented quantization ; fused bias removal ; FPGA acceleration ; sum-of-absolute-difference (SAD)

## 中文关键词

AdderNet；面向激活量化；融合偏置消除；FPGA 加速；绝对差之和（SAD）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
