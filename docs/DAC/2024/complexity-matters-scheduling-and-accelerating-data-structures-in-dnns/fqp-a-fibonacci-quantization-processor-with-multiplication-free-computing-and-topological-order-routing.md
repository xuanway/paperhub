---
title: "FQP: A Fibonacci Quantization Processor with Multiplication-Free Computing and Topological-Order Routing"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · FQP：一种采用无乘法计算与拓扑序路由的斐波那契量化处理器"
tags:
  - "DAC2024"
  - "Quantization"
  - "Fibonacci Numbers"
  - "DNN Accelerator"
---

# FQP: A Fibonacci Quantization Processor with Multiplication-Free Computing and Topological-Order Routing

**中文标题：** FQP：一种采用无乘法计算与拓扑序路由的斐波那契量化处理器

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Xiaolong Yang, Yang Wang, Yubing Qin, Jiachen Wang, Shaojun Wei, Yang Hu, Shouyi YIN

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a230；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

With the continuous advancement of artificial intelligence, neural networks exhibit an escalating parameter size, demanding increased computational power and excessive memory access. Low bit-width quantization emerges as a viable solution to address this challenge. However, conventional low bit-width uniform quantization suffers from a mismatch with the weight and activation data distribution in neural networks, resulting in accuracy degradation. We propose Fibonacci Quantization, which matches the distribution of weights and activations by using Fibonacci numbers. It achieves negligible accuracy loss for ResNet50 on ImageNet1k with both activations and weights quantized to 4-bit. Based on the Fibonacci Quantization, we present the Fibonacci Quantization Processor. It comprises two types of multiplication-free computing units: the Dualistic-Transformation Adder (DTA) and the Bit-Exclusive Adder (BEA), both capable of transforming the multiplication of Fibonacci numbers into simple addition. In addition, to effectively map multiplications of small and large Fibonacci numbers onto BEA and DTA, we propose Topological-Order Routing (TOR) that routes data either to the previous or current position. Our 4-bit Fibonacci quantization achieves a 0.98% higher accuracy compared with 4-bit uniform quantization for ResNet50 on ImageNet1k. For equivalent accuracy, our proposed processor outperforms uniform quantization with 2.17× higher energy efficiency.

## 中文摘要

随着人工智能的持续进步，神经网络的参数规模不断攀升，对算力的需求增加并带来过多的内存访问。低位宽量化成为应对这一挑战的可行方案。然而，传统低位宽均匀量化与神经网络中权重和激活的数据分布不匹配，导致精度下降。我们提出斐波那契量化（Fibonacci Quantization），利用斐波那契数来匹配权重与激活的分布。在 ImageNet1k 上的 ResNet50 中，当激活与权重均量化为 4 比特时，它实现了可忽略的精度损失。基于斐波那契量化，我们提出了斐波那契量化处理器。它包含两类无乘法计算单元：对偶变换加法器（Dualistic-Transformation Adder，DTA）与按位互斥加法器（Bit-Exclusive Adder，BEA），二者均能将斐波那契数的乘法转化为简单的加法。此外，为有效地将小斐波那契数与大斐波那契数的乘法映射到 BEA 与 DTA 上，我们提出拓扑序路由（Topological-Order Routing，TOR），将数据路由至前一个或当前位置。对于 ImageNet1k 上的 ResNet50，我们的 4 比特斐波那契量化相比 4 比特均匀量化取得了高出 0.98% 的精度。在同等精度下，我们提出的处理器相比均匀量化具有 2.17× 更高的能效。

## 英文关键词

Quantization ; Fibonacci Numbers ; DNN Accelerator ; BERT ; ResNet

## 中文关键词

量化；斐波那契数；DNN 加速器；BERT；ResNet

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
