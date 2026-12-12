---
title: "MAUnet: Multiscale Attention U-Net for Effective IR Drop Prediction"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · MAUnet：用于高效 IR Drop 预测的多尺度注意力 U-Net"
tags:
  - "DAC2024"
  - "IR drop analysis"
  - "U-Net"
  - "Attention mechanism"
---

# MAUnet: Multiscale Attention U-Net for Effective IR Drop Prediction

**中文标题：** MAUnet：用于高效 IR Drop 预测的多尺度注意力 U-Net

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Mingyue Wang, Yuanqing Cheng, Yage Lin, Kelin Peng, Shunchuan Yang, Zhou Jin, Wei Xing

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a264；[DOI](https://doi.org/10.1145/3649329.3658465)

## 英文摘要

The efficient analysis of power grids is a crucial yet computationally challenging task in integrated circuit (IC) design, given the shrinking power supply voltage of ultra deep-submicron VLSI design. Different from the conventional modified nodal analysis technique, this paper introduces MAUnet, an innovative machine-learning model that redefines state-of-the-art full-chip static IR drop prediction. MAUnet ingeniously integrates multi-scale convolutional blocks, attention mechanisms, and U-Net architecture to optimize prediction accuracy. The multi-scale convolutional blocks significantly enhance feature extraction from image-based data, while the attention mechanism precisely identifies hotspot regions. The U-Net architecture, on the other hand, enables scalable image-to-image prediction applicable to circuits of any size. Uniquely, MAUnet also incorporates a pioneering fusion method that synergies both power grids and image-based data. Additionally, we introduce a low-rank approximation transfer learning technique to extend MAUnet's applicability to unseen test cases. Benchmark tests validate MAUnet's superior performance, achieving an average error of less than 6% relative to the average IR drop on three benchmarks. The performance enhancements offered by our proposed method are substantial, outperforming the current state-of-the-art method, IREDGe, by considerable margins of 29%, 65%, and 68% in three canonical benchmarks. Transfer learning is validated to enable model to achieve effective improvement on real circuit test cases. Compared to commercial tools, which often require hours to deliver results, the proposed method provides orders of magnitude speed-up with negligible error in practice.

## 中文摘要

鉴于超深亚微米 VLSI 设计中供电电压不断降低，电源网格的高效分析在集成电路（IC）设计中是一项关键但计算上极具挑战的任务。与传统改进节点分析技术不同，本文提出 MAUnet，这是一种创新的机器学习模型，重新定义了最先进的全芯片静态 IR Drop 预测。MAUnet 巧妙融合多尺度卷积块、注意力机制与 U-Net 架构以优化预测精度。多尺度卷积块显著增强了对基于图像的数据的特征提取，而注意力机制可精确识别热点区域。另一方面，U-Net 架构实现了可扩展的图像到图像预测，适用于任意规模的电路。独特之处在于，MAUnet 还引入了一种开创性的融合方法，将电源网格与图像化数据协同起来。此外，我们引入一种低秩近似迁移学习技术，将 MAUnet 的适用性扩展到未见过的测试用例。基准测试验证了 MAUnet 的优越性能，在三个基准上相对于平均 IR Drop 实现了低于 6% 的平均误差。我们方法带来的性能提升十分显著，在三个典型基准上分别以 29%、65% 与 68% 的可观幅度超越了当前最先进的方法 IREDGe。迁移学习被验证可使模型在真实电路测试用例上获得有效提升。与通常需要数小时才能给出结果的商用工具相比，所提方法在实践中以可忽略的误差提供了数量级的加速。

## 英文关键词

IR drop analysis ; U-Net ; Attention mechanism ; Machine learning ; power grid analysis

## 中文关键词

IR Drop 分析；U-Net；注意力机制；机器学习；电源网格分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
