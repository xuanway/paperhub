---
title: "E-DGCN: An Efficient Architecture Design for Accelerating Dynamic Graph Convolutional Network (DGCN) Inference"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · E-DGCN：一种面向动态图卷积网络（DGCN）推理的高效硬件加速器设计"
tags:
  - "DAC2024"
  - "dynamic graph convolutional network"
  - "reconfigurable processing elements"
  - "adaptive dataflow"
---

# E-DGCN: An Efficient Architecture Design for Accelerating Dynamic Graph Convolutional Network (DGCN) Inference

**中文标题：** E-DGCN：一种面向动态图卷积网络（DGCN）推理的高效硬件加速器设计

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Yingnan Zhao, Ke Wang, Jiaqi Yang, Ahmed Louri

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a324；[DOI](https://doi.org/10.1145/3649329.3658254)

## 英文摘要

Dynamic graph convolutional networks (DGCNs) have been increasingly used to extend machine learning techniques to applications that involve graph-structured data with temporal changes. A typical DGCN model is comprised of graph convolutional network (GCN) layers to capture spatial information, followed by recurrent network (RNN) layers for temporal information. Designing a high-performance and energy-efficient DGCN accelerator is challenging due to the distinct computation and communication requirements of the GCN and RNN layers. Specifically, the computation of GCN layers can be abstracted as Sparse-dense and General Matrix-matrix Multiplication (SpMM and GeMM), while RNN layers involve extensive element-wise addition and Hadamard product in addition to SpMM and GeMM. For data communication, GCN layers necessitate irregular data memory access due to the unstructured distribution of vertices involved in graphs, whereas RNN layers exhibit a predictable memory access pattern. We propose E-DGCN, a high-performance and energy-efficient accelerator design for improved DGCN inference. The proposed E-DGCN comprises reconfigurable processing elements that efficiently support diverse types of data computations required by GCN and RNN layers, a flexible on-chip interconnection design with an adaptive dataflow to improve data reuse during DGCN inference, and a lightweight vertex caching algorithm to leverage data locality and reduce off-chip memory access while processing temporal information. Experimental results show that the E-DGCN achieves 2.2x speed-up and 2.6x energy savings on average as compared to existing DGCN accelerators.

## 中文摘要

动态图卷积网络（DGCN）已被越来越多地用于将机器学习技术拓展到涉及具有时间变化的图结构数据的应用中。典型的 DGCN 模型由用于捕捉空间信息的图卷积网络（GCN）层与随后用于时间信息的循环网络（RNN）层构成。由于 GCN 层与 RNN 层在计算和通信需求上截然不同，设计高性能、高能效的 DGCN 加速器颇具挑战。具体而言，GCN 层的计算可抽象为稀疏-稠密矩阵乘法与通用矩阵乘法（SpMM 和 GeMM），而 RNN 层除 SpMM 和 GeMM 之外还涉及大量逐元素加法与 Hadamard 积。在数据通信方面，由于图中顶点分布非结构化，GCN 层需要非规则的数据内存访问，而 RNN 层则表现出可预测的内存访问模式。我们提出 E-DGCN，一种面向改进 DGCN 推理的高性能、高能效加速器设计。所提出的 E-DGCN 包含可重构处理单元，能够高效支持 GCN 层与 RNN 层所需的多种类型数据计算；一种具有自适应数据流的灵活片上互连设计，用于在 DGCN 推理期间改善数据复用；以及一种轻量级顶点缓存算法，用于在处理时间信息时利用数据局部性并减少片外内存访问。实验结果表明，与现有 DGCN 加速器相比，E-DGCN 平均取得 2.2× 的加速和 2.6× 的节能。

## 英文关键词

dynamic graph convolutional network ; reconfigurable processing elements ; adaptive dataflow ; vertex caching ; on-chip interconnection

## 中文关键词

动态图卷积网络；可重构处理单元；自适应数据流；顶点缓存；片上互连

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
