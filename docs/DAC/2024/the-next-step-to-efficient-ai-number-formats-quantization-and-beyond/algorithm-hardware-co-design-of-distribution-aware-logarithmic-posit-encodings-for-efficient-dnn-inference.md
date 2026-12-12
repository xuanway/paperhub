---
title: "Algorithm-Hardware Co-Design of Distribution-Aware Logarithmic-Posit Encodings for Efficient DNN Inference"
description: "DAC 2024 · The Next Step to Efficient AI: Number Formats, Quantization and Beyond · 面向高效 DNN 推理的分布感知对数-Posit 编码的算法-硬件协同设计"
tags:
  - "DAC2024"
  - "DNN quantization"
  - "logarithmic posits"
  - "genetic algorithm"
---

# Algorithm-Hardware Co-Design of Distribution-Aware Logarithmic-Posit Encodings for Efficient DNN Inference

**中文标题：** 面向高效 DNN 推理的分布感知对数-Posit 编码的算法-硬件协同设计

**所属 Session：** [The Next Step to Efficient AI: Number Formats, Quantization and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Akshat Ramachandran, Zishen Wan, Geonhwa Jeong, John Gustafson, Tushar Krishna

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a326；[DOI](https://doi.org/10.1145/3649329.3656544)

## 英文摘要

Traditional Deep Neural Network (DNN) quantization methods using integer or floating-point data types struggle to capture diverse DNN parameter distributions and often require large silicon overhead and intensive quantization-aware training. In this study, we introduce Logarithmic Posits (LP), an adaptive, hardware-friendly data type inspired by posits that dynamically adapts to DNN weight/activation distributions by parameterizing LP bit fields. We also develop a novel genetic-algorithm based framework, LP Quantization (LPQ), to find optimal layer-wise LP parameters while reducing representational divergence between quantized and fullprecision models through a novel global-local contrastive objective. Additionally, we design a LP accelerator (LPA) architecture comprising of mixed-precision LP processing elements (PEs). Our algorithmhardware co-design demonstrates on average <1% drop in top-1 accuracy across various CNN and ViT models. It also achieves ∼ 2× improvements in performance per unit area and 2.2× gains in energy efficiency compared to state-of-the-art quantization accelerators using different data types.

## 中文摘要

传统的使用整数或浮点数据类型的深度神经网络（DNN）量化方法难以刻画 DNN 参数的多样分布，并且往往需要较大的硅开销和密集的量化感知训练。在本研究中，我们提出对数 Posit（Logarithmic Posits，LP），这是一种受 posit 启发、自适应且硬件友好的数据类型，它通过参数化 LP 位域来动态适应 DNN 权重/激活的分布。我们还开发了一个新颖的基于遗传算法的框架——LP 量化（LP Quantization，LPQ），通过一种新颖的全局-局部对比目标，在为每一层寻找最优 LP 参数的同时减小量化模型与全精度模型之间的表示差异。此外，我们设计了一种 LP 加速器（LPA）架构，由混合精度 LP 处理单元（PE）组成。我们的算法-硬件协同设计在各种 CNN 与 ViT 模型上平均表现出 top-1 准确率下降不到 1%。与使用不同数据类型的最先进量化加速器相比，它还在单位面积性能上取得约 2× 的提升，并在能效上取得 2.2× 的收益。

## 英文关键词

DNN quantization ; logarithmic posits ; genetic algorithm ; mixed-precision processing elements ; algorithm-hardware co-design

## 中文关键词

DNN 量化；对数 Posit；遗传算法；混合精度处理单元；算法-硬件协同设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
