---
title: "PPGNN: Fast and Accurate Privacy-Preserving Graph Neural Network Inference via Parallel and Pipelined Arithmetic-and-Logic FHE Accelerator"
description: "DAC 2024 · Hardware Security Primitives · PPGNN：经由并行流水化算术与逻辑 FHE 加速器实现快速准确的隐私保护图神经网络推理"
tags:
  - "DAC2024"
  - "Graph neural networks"
  - "Privacy-preserving"
  - "Fully homomorphic encryption"
---

# PPGNN: Fast and Accurate Privacy-Preserving Graph Neural Network Inference via Parallel and Pipelined Arithmetic-and-Logic FHE Accelerator

**中文标题：** PPGNN：经由并行流水化算术与逻辑 FHE 加速器实现快速准确的隐私保护图神经网络推理

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Yuntao Wei, Xueyan Wang, Song Bian, Yicheng Huang, Weisheng Zhao, Yier Jin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a273；[DOI](https://doi.org/10.1145/3649329.3656517)

## 英文摘要

Graph Neural Networks (GNNs) are increasingly used in fields like social media and bioinformatics, promoting the prosperity of cloudbased GNN inference services. Nevertheless, data privacy becomes a critical issue when handling sensitive information. Fully Homomorphic Encryption (FHE) enables computations on encrypted data, while privacy-preserving GNN inference generally necessitates ensuring graph structure data confidentiality and maintaining computation precision, both of which are computationally expensive in FHE. Existing schemes of GNNs inference with FHE are deterred by either computational overhead, accuracy degradation, or incomplete data protection. This paper presents PPGNN to address these challenges all at once. We first propose a novel privacy-preserving GNN inference algorithm utilizing a high-accuracy arithmetic-andlogic FHE approach, meanwhile only need much smaller parameters, substantially reducing computational complexity and facilitating parallel processing. Correspondingly, a dedicated hardware architecture has been designed to implement these innovations, with featured specialized units for arithmetic and logic FHE operations in a pipelined manner. Collectively, PPGNN achieves 2.7× and 1.5× speedup over state-of-the-art Arithmetic FHE and Logic FHE accelerators while ensuring high accuracy, simultaneously with about 18× energy reduction on average.

## 中文摘要

图神经网络（GNN）正越来越多地应用于社交媒体与生物信息学等领域，推动了基于云的 GNN 推理服务的繁荣。然而，在处理敏感信息时，数据隐私成为关键问题。全同态加密（FHE）使得在密文上进行计算成为可能，而隐私保护 GNN 推理通常需要同时保证图结构数据的机密性与维持计算精度，这两者在 FHE 中都是计算昂贵的。现有的基于 FHE 的 GNN 推理方案受制于计算开销、精度下降或不完整的数据保护。本文提出 PPGNN，以一次性应对所有这些挑战。我们首先提出一种新颖的隐私保护 GNN 推理算法，利用高精度的算术与逻辑一体 FHE 方法，同时只需要小得多的参数，从而大幅降低计算复杂度并便于并行处理。相应地，我们设计了一种专用硬件架构来实现这些创新，其特色是以流水化方式实现算术与逻辑 FHE 运算的专用单元。综合而言，PPGNN 在确保高精度的同时，相较最先进的算术 FHE 与逻辑 FHE 加速器分别取得 2.7× 与 1.5× 的加速，并平均实现约 18× 的能耗降低。

## 英文关键词

Graph neural networks ; Privacy-preserving ; Fully homomorphic encryption ; Hardware-software co-design ; Arithmetic-and-Logic FHE

## 中文关键词

图神经网络（GNN）；隐私保护；全同态加密（FHE）；软硬件协同设计；算术与逻辑一体 FHE

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
