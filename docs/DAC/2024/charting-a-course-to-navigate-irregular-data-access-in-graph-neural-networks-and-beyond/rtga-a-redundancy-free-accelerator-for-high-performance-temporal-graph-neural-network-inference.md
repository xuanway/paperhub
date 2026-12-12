---
title: "RTGA: A Redundancy-free Accelerator for High-Performance Temporal Graph Neural Network Inference"
description: "DAC 2024 · Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond! · RTGA：一种面向高性能时序图神经网络推理的无冗余加速器"
tags:
  - "DAC2024"
  - "temporal graph neural network"
  - "redundancy-free execution"
  - "temporal tree"
---

# RTGA: A Redundancy-free Accelerator for High-Performance Temporal Graph Neural Network Inference

**中文标题：** RTGA：一种面向高性能时序图神经网络推理的无冗余加速器

**所属 Session：** [Charting a Course to Navigate Irregular Data Access in Graph Neural Networks and Beyond!](index.md) · [DAC 2024](../index.md)

**作者：** Hui Yu, Yu Zhang, Andong Tan, Chenze Lu, Jin Zhao, Xiaofei Liao, Hai Jin, Haikun Liu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a111；[DOI](https://doi.org/10.1145/3649329.3656241)

## 英文摘要

Temporal Graph Neural Network (TGNN) has attracted much research attention because it can capture the dynamic nature of complex networks. However, existing solutions suffer from redundant computation overhead and excessive off-chip communications for TGNN inference because they often rely on redundant graph sampling and repeatedly fetching the features and vertex memory. This paper proposes a redundancy-free accelerator, RTGA, for high-performance TGNN inference. Specifically, RTGA proposes a redundancyaware execution approach with temporal tree into a novel accelerator design to effectively eliminate unnecessary data processing for fewer redundant computations and off-chip communications and also designs a temporal-aware data caching method to improve data locality for TGNN. We have implemented and evaluated RTGA on a Xilinx Alveo U280 FPGA card. Compared with cutting-edge software solutions (i.e., TGN and TGL) and hardware solutions (i.e., BlockGNN and FlowGNN), RTGA improves the performance of TGNN inference by an average of 473.2x, 87.4x, 8.2x, and 6.9x and saves energy by 542.8x, 102.2x, 9.4x, and 8.3x, respectively.

## 中文摘要

时序图神经网络（TGNN）因其能够捕捉复杂网络的动态特性而受到大量研究关注。然而，现有方案在 TGNN 推理中面临冗余计算开销与过多片外通信的问题，因为它们往往依赖冗余的图采样并反复取回特征与顶点内存。本文提出一种无冗余加速器 RTGA，用于高性能 TGNN 推理。具体而言，RTGA 将结合时序树的冗余感知执行方法引入新颖的加速器设计中，以有效消除不必要的数据处理，从而减少冗余计算与片外通信；同时设计了一种时序感知的数据缓存方法，以提升 TGNN 的数据局部性。我们在 Xilinx Alveo U280 FPGA 卡上实现并评估了 RTGA。与前沿软件方案（即 TGN 和 TGL）以及硬件方案（即 BlockGNN 和 FlowGNN）相比，RTGA 将 TGNN 推理性能平均分别提升 473.2×、87.4×、8.2× 和 6.9×，并分别节省能耗 542.8×、102.2×、9.4× 和 8.3×。

## 英文关键词

temporal graph neural network ; redundancy-free execution ; temporal tree ; FPGA accelerator ; data locality

## 中文关键词

时序图神经网络；无冗余执行；时序树；FPGA 加速器；数据局部性

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
