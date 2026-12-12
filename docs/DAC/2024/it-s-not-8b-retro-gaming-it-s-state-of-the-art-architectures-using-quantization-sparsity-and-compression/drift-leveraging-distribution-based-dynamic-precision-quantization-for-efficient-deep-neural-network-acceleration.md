---
title: "Drift: Leveraging Distribution-based Dynamic Precision Quantization for Efficient Deep Neural Network Acceleration"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · Drift：利用基于分布的动态精度量化实现高效深度神经网络加速"
tags:
  - "DAC2024"
  - "Dynamic Precision Quantization"
  - "Deep Neural Network Acceleration"
  - "Distribution-Based Quantization"
---

# Drift: Leveraging Distribution-based Dynamic Precision Quantization for Efficient Deep Neural Network Acceleration

**中文标题：** Drift：利用基于分布的动态精度量化实现高效深度神经网络加速

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Lian Liu, Zhaohui Xu, Yintao He, Ying Wang, Huawei Li, Xiaowei Li, Yinhe, Han, CICS, SKLP, Shanghai Innovation

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a140；[DOI](https://doi.org/10.1145/3649329.3655986)

## 英文摘要

Quantization is one of the most hardware-efficient ways to reduce inference costs for deep neural network (DNN) models. Nevertheless, with the continuous increase of DNN model sizes (240× in two years) and the emergence of large language models, existing static quantization methods fail to utilize the sparsity and redundancy of models sufficiently. Motivated by the pervasive dynamism in data tensors across DNN models, we propose a dynamic precision quantization algorithm to further reduce computational costs beyond statically quantized DNN models. Furthermore, we find that existing precision-flexible accelerators cannot support the DNN models with dynamic precision. To this end, we design a novel accelerator, Drift, and achieve online scheduling to efficiently support dynamic precision execution. We conduct experiments with various DNN models, including CNN-based and Transformer-based models. Evaluation results show that Drift achieves 2.85× speedup and 3.12× energy saving compared to existing precision-flexible accelerators with statically quantized models.

## 中文摘要

量化是降低深度神经网络（DNN）模型推理成本最为硬件高效的方式之一。然而，随着 DNN 模型规模持续增长（两年内增长 240×）以及大型语言模型的出现，现有的静态量化方法无法充分利用模型的稀疏性与冗余性。受 DNN 模型中数据张量普遍存在的动态性启发，我们提出一种动态精度量化算法，以在静态量化 DNN 模型的基础上进一步降低计算成本。此外，我们发现现有的精度灵活（precision-flexible）加速器无法支持具有动态精度的 DNN 模型。为此，我们设计了一种新颖的加速器 Drift，并实现在线调度，以高效支持动态精度执行。我们针对包括基于 CNN 和基于 Transformer 的模型在内的多种 DNN 模型开展了实验。评估结果表明，与采用静态量化模型的现有精度灵活加速器相比，Drift 实现了 2.85× 的加速和 3.12× 的节能。

## 英文关键词

Dynamic Precision Quantization ; Deep Neural Network Acceleration ; Distribution-Based Quantization ; Online Scheduling ; Precision-Flexible Accelerator

## 中文关键词

动态精度量化；深度神经网络加速；基于分布的量化；在线调度；精度灵活加速器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
