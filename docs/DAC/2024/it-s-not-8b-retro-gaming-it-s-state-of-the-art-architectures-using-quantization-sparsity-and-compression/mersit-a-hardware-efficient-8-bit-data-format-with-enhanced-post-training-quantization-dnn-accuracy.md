---
title: "MERSIT: A Hardware-Efficient 8-bit Data Format with Enhanced Post-Training Quantization DNN Accuracy"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · MERSIT：一种提升训练后量化 DNN 精度的硬件高效 8 位数据格式"
tags:
  - "DAC2024"
  - "Post-Training Quantization (PTQ)"
  - "8-bit Data Format"
  - "Posit Format"
---

# MERSIT: A Hardware-Efficient 8-bit Data Format with Enhanced Post-Training Quantization DNN Accuracy

**中文标题：** MERSIT：一种提升训练后量化 DNN 精度的硬件高效 8 位数据格式

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Nguyen-Dong Ho, Gyujun Jeong, Cheol-Min Kang, Seungkyu Choi, Ik Joon Chang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a52；[DOI](https://doi.org/10.1145/3649329.3655907)

## 英文摘要

Post-training quantization (PTQ) models utilizing conventional 8bit Integer or floating-point formats still exhibit significant accuracy drops in modern deep neural networks (DNNs), rendering them unreliable. This paper presents MERSIT, a novel 8-bit PTQ data format designed for various DNNs. While leveraging the dynamic configuration of exponent and fraction bits derived from Posit data format, MERSIT demonstrates enhanced hardware efficiency through the proposed merged decoding scheme. Our evaluation indicates that MERSIT yields more reliable 8-bit PTQ models, exhibiting superior accuracy across various DNNs compared to conventional floating-point formats. Furthermore, the proposed processing unit saves 26.6% in area and 22.2% in power consumption compared to the Posit-based unit, while maintaining comparable efficiency to the floating-point-based unit.

## 中文摘要

采用传统 8 位整型或浮点格式的训练后量化（PTQ）模型在现代深度神经网络（DNN）中仍表现出显著的精度下降，使其不可靠。本文提出 MERSIT，一种面向多种 DNN 的新型 8 位 PTQ 数据格式。MERSIT 借鉴 Posit 数据格式中指数位与尾数位可动态配置的特性，并通过所提出的合并解码方案展现出更高的硬件效率。我们的评估表明，与传统的浮点格式相比，MERSIT 能产生更可靠的 8 位 PTQ 模型，在多种 DNN 上表现出更优的精度。此外，与基于 Posit 的运算单元相比，所提出的处理单元在面积上节省 26.6%、在功耗上节省 22.2%，同时保持与基于浮点的运算单元相当的效率。

## 英文关键词

Post-Training Quantization (PTQ) ; 8-bit Data Format ; Posit Format ; Merged Decoding Scheme ; DNN Accuracy

## 中文关键词

训练后量化（PTQ）；8 位数据格式；Posit 格式；合并解码方案；DNN 精度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
