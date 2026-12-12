---
title: "ZeroTetris: A Spacial Feature Similarity-based Sparse MLP Engine for Neural Volume Rendering"
description: "DAC 2024 · Where Analog, Digital, and ML/AI Meet! · ZeroTetris：面向神经体渲染的基于空间特征相似性的稀疏 MLP 引擎"
tags:
  - "DAC2024"
  - "Neural Volume Rendering"
  - "Sparse Matrix Multiplication"
  - "Hardware Accelerator"
---

# ZeroTetris: A Spacial Feature Similarity-based Sparse MLP Engine for Neural Volume Rendering

**中文标题：** ZeroTetris：面向神经体渲染的基于空间特征相似性的稀疏 MLP 引擎

**所属 Session：** [Where Analog, Digital, and ML/AI Meet!](index.md) · [DAC 2024](../index.md)

**作者：** Haochuan Wan, Linjie Ma, Antong Li, Pingqiang Zhou, Jingyi Yu, Xin Lou

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a224；[DOI](https://doi.org/10.1145/3649329.3655684)

## 英文摘要

Neural Volume Rendering (NVR), a novel paradigm for the longstanding problem of photo-realistic rendering of virtual worlds, has developed explosively in the past three years. The unique and substantial computational requirements of NVR pose challenge on deploying NVR to existing dedicated accelerator for neural networks. In this work, we propose ZeroTetris, a spacial feature similaritybased sparse multilayer perceptron (MLP) hardware accelerator for NVR. By leveraging the unique similarity-based sparsity between adjacent sampling points in NVR models, ZeroTetris efficiently bypass the computation of zero activations, thereby enhancing energy efficiency. Evaluation results affirm the effectiveness of the proposed design, showcasing ZeroTetris's superior performance in both area and power efficiency compared to other dedicated sparse matrix multiplication or MLP accelerator designs.

## 中文摘要

神经体渲染（Neural Volume Rendering，NVR）是为虚拟世界照片级真实感渲染这一长期存在的问题而提出的新范式，在过去三年中发展迅猛。NVR 独特且巨大的计算需求，给将其部署到现有的神经网络专用加速器上带来了挑战。在本工作中，我们提出了 ZeroTetris，一款面向 NVR 的基于空间特征相似性的稀疏多层感知机（multilayer perceptron，MLP）硬件加速器。通过利用 NVR 模型中相邻采样点之间独特的基于相似性的稀疏性，ZeroTetris 能够高效地跳过零激活值的计算，从而提升能效。评估结果证实了所提出设计的有效性，ZeroTetris 在面积与功耗效率方面均优于其他专用稀疏矩阵乘法或 MLP 加速器设计。

## 英文关键词

Neural Volume Rendering ; Sparse Matrix Multiplication ; Hardware Accelerator ; spatial feature similarity ; multilayer perceptron (MLP)

## 中文关键词

神经体渲染；稀疏矩阵乘法；硬件加速器；空间特征相似性；多层感知机（MLP）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
