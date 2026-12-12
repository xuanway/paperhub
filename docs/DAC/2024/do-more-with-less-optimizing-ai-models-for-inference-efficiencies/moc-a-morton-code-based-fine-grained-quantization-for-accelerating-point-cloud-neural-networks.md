---
title: "MoC: A Morton-Code-Based Fine-Grained Quantization for Accelerating Point Cloud Neural Networks"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · MoC：一种基于 Morton 码的细粒度量化，用于加速点云神经网络"
tags:
  - "DAC2024"
  - "point cloud neural network"
  - "Morton code"
  - "mixed-precision quantization"
---

# MoC: A Morton-Code-Based Fine-Grained Quantization for Accelerating Point Cloud Neural Networks

**中文标题：** MoC：一种基于 Morton 码的细粒度量化，用于加速点云神经网络

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Xueyuan Liu, Zhuoran Song, Hao Chen, Xing Li, Xiaoyao Liang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a42；[DOI](https://doi.org/10.1145/3649329.3655905)

## 英文摘要

Point Cloud Neural Network (PCNN) plays an essential role in various 3D applications, with some of them even being time-sensitive and safety-critical. However, the large scale of unordered points with lengthy features results in heavy computational workloads, making them far from real-time processing. To address this challenge, we propose MoC, a Morton-code-based fine-grained quantization for accelerating PCNNs. Specifically, we utilize Morton code to capture the spatial locality among points. Then, we gather nearby points with similar features into a region. Considering the similarity in features of nearby points, we propose to decompose features into base and offsets, where the offsets fall within a narrow range. Building upon this, we introduce a two-level mixed-precision quantization. In the first level, we quantize offsets with low precision, while keeping the base in high precision to ensure accuracy. For the second level, noticing the different data distribution of offsets across various regions, we employ two types of low precision at the region level, which provides opportunities to further accelerate feature computations. To support our algorithm, we design a hardware architecture that parallelizes the Morton code path with the critical path. In our extensive experiments on various datasets, our algorithm-architecture co-designed method demonstrates 12×, 6.3×, 4.7×, 3.8×, 3.4× and 2.8× speedup and 19.3×, 9.7×, 6.0×, 5.2×, 4.6× and 4.1× energy savings over CPU, Server and Edge GPUs, state-of-the-art ASICs (incl. PointAcc, MARS, PRADA) with negligible accuracy loss.

## 中文摘要

点云神经网络（PCNN）在各类 3D 应用中扮演着至关重要的角色，其中一些应用甚至是时间敏感且安全关键的。然而，无序点的大规模特性以及冗长的特征导致计算负载沉重，使其远不能实现实时处理。为应对这一挑战，我们提出 MoC，一种基于 Morton 码的细粒度量化，用于加速 PCNN。具体而言，我们利用 Morton 码来捕捉点之间的空间局部性。然后，我们将特征相似的邻近点聚集到一个区域中。鉴于邻近点在特征上的相似性，我们提出将特征分解为基值与偏移量，其中偏移量落在较窄的范围内。在此基础上，我们引入两级混合精度量化。在第一级中，我们以低精度量化偏移量，同时保持基值为高精度以确保精度。对于第二级，注意到偏移量在不同区域间数据分布的差异，我们在区域层面采用两种低精度，从而为进一步加速特征计算提供机会。为支撑我们的算法，我们设计了一种将 Morton 码路径与关键路径并行化的硬件架构。在针对多种数据集的大量实验中，我们的算法-架构协同设计方法相比 CPU、服务器 GPU 与边缘 GPU、最先进 ASIC（包括 PointAcc、MARS、PRADA）分别取得 12×、6.3×、4.7×、3.8×、3.4× 和 2.8× 的加速以及 19.3×、9.7×、6.0×、5.2×、4.6× 和 4.1× 的节能，且精度损失可忽略。

## 英文关键词

point cloud neural network ; Morton code ; mixed-precision quantization ; spatial locality ; hardware architecture

## 中文关键词

点云神经网络；Morton 码；混合精度量化；空间局部性；硬件架构

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
