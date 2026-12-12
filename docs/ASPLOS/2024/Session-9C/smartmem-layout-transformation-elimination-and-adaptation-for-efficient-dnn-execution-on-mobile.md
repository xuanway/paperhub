---
title: "SmartMem: Layout Transformation Elimination and Adaptation for Efficient DNN Execution on Mobile"
description: "ASPLOS 2024 · Session 9C · SmartMem：面向移动端高效 DNN 执行的布局变换消除与适配"
tags:
  - "ASPLOS2024"
  - "layout transformation"
  - "DNN execution"
  - "mobile devices"
---

# SmartMem: Layout Transformation Elimination and Adaptation for Efficient DNN Execution on Mobile

**中文标题：** SmartMem：面向移动端高效 DNN 执行的布局变换消除与适配

**所属 Session：** [Session 9C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Wei Niu, Md Musfiqur Rahman Sanim, Zhihao Shu, Jiexiong Guan, Xipeng Shen, Miao Yin, Gagan Agrawal, Bin Ren

**来源：** ASPLOS 2024 第 3 卷，pp. 916–931；[DOI](https://doi.org/10.1145/3620666.3651384)

## 英文摘要

This work is motivated by recent developments in Deep Neural Networks, particularly the Transformer architectures underlying applications such as ChatGPT, and the need for performing inference on mobile devices. Focusing on emerging transformers (specifically the ones with computationally efficient Swin-like architectures) and large models (e.g., Stable Diffusion and LLMs) based on transformers, we observe that layout transformations between the computational operators cause a significant slowdown in these applications. This paper presents SmartMem, a comprehensive framework for eliminating most layout transformations, with the idea that multiple operators can use the same tensor layout through careful choice of layout and implementation of operations. Our approach is based on classifying the operators into four groups, and considering combinations of producer-consumer edges between the operators. We develop a set of methods for searching such layouts. Another component of our work is developing efficient memory layouts for 2.5 dimensional memory commonly seen in mobile devices. Our experimental results show that SmartMem outperforms 5 state-of-the-art DNN execution frameworks on mobile devices across 18 varied neural networks, including CNNs, Transformers with both local and global attention, as well as LLMs. In particular, compared to DNNFusion, SmartMem achieves an average speedup of 2.8×, and outperforms TVM and MNN with speedups of 6.9× and 7.9×, respectively, on average.

## 中文摘要

本工作由深度神经网络的最新进展——特别是支撑 ChatGPT 等应用的 Transformer 架构——以及移动设备上执行推理的需求所驱动。聚焦于新兴的 transformer（特别是具有计算高效 Swin 类架构的模型）和基于 transformer 的大型模型（例如 Stable Diffusion 和 LLM），我们观察到计算算子之间的布局变换会导致这些应用显著变慢。本文提出 SmartMem，一个用于消除大多数布局变换的综合框架，其思想是通过仔细选择布局和实现算子，使多个算子能够使用相同的张量布局。我们的方法基于将算子划分为四个组，并考虑算子之间生产者-消费者边的组合。我们开发了一组用于搜索此类布局的方法。我们工作的另一部分是针对移动设备中常见的 2.5 维存储器开发高效的存储布局。我们的实验结果表明，SmartMem 在 18 个不同的神经网络（包括 CNN、具有局部和全局注意力的 Transformer 以及 LLM）上，在移动设备上优于 5 个最先进的 DNN 执行框架。特别是，与 DNNFusion 相比，SmartMem 平均实现 2.8× 的加速，并在平均意义上以 6.9× 和 7.9× 的加速分别优于 TVM 和 MNN。

## 英文关键词

layout transformation ; DNN execution ; mobile devices ; Transformers ; memory layout

## 中文关键词

布局变换；DNN 执行；移动设备；Transformer；存储布局

[返回 Session 9C](index.md) · [ASPLOS 2024 主页](../index.md)