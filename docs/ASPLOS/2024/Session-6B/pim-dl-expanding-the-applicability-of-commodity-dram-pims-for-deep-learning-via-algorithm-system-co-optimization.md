---
title: "PIM-DL: Expanding the Applicability of Commodity DRAM-PIMs for Deep Learning via Algorithm-System Co-Optimization"
description: "ASPLOS 2024 · Session 6B · PIM-DL：通过算法-系统协同优化拓展商用 DRAM-PIM 在深度学习中的适用性"
tags:
  - "ASPLOS2024"
  - "near-memory processing"
  - "machine learning"
---

# PIM-DL: Expanding the Applicability of Commodity DRAM-PIMs for Deep Learning via Algorithm-System Co-Optimization

**中文标题：** PIM-DL：通过算法-系统协同优化拓展商用 DRAM-PIM 在深度学习中的适用性

**所属 Session：** [Session 6B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Cong Li, Zhe Zhou, Yang Wang, Fan Yang, Ting Cao, Mao Yang, Yun Liang, Guangyu Sun

**来源：** ASPLOS 2024 第 2 卷，pp. 879–896；[DOI](https://doi.org/10.1145/3620665.3640376)

## 英文摘要

DRAM-based processing-in-memory (DRAM-PIM) has gained commercial prominence in recent years. However, their integration for deep learning acceleration poses inherent challenges. Existing DRAM-PIMs are limited in computational capabilities, primarily applicable for element-wise and GEMV operators. Unfortunately, these operators contribute only a small portion of the execution time in most DNN workloads. Current systems still necessitate powerful hosts to handle a significant portion of compute-heavy operators. To expand the applicability of commodity DRAM-PIMs in accelerating deep learning, we introduce a novel PIM-DL framework. The philosophy behind PIM-DL is to replace the compute-heavy GEMM operations in linear layers with Lookup-Tables (LUTs). Such LUT-based neural networks (LUT-NNs) substantially reduce multiplications in DNN inference, rendering them suitable for efficient execution on DRAM-PIMs. To accurately convert DNNs into LUT-NNs and achieve optimal inference serving performance, we first introduce an enhanced LUT-NN (eLUT-NN) algorithm for model calibration, then we propose an Auto-Tuner capable of optimizing the mapping parameters on diverse DRAM-PIM platforms. We evaluate PIM-DL on off-the-shelf UPMEM PIM-DIMM products and simulated HBM-PIM/AiM platforms across multiple contemporary DNN workloads. Compared with GEMM-based inference on DRAM-PIMs, PIM-DL achieves 22.6×~37.1× speedup. Compared with CPU/GPU-based inference, PIM-DL achieves up to 3.54×/1.20× speedup.

## 中文摘要

基于 DRAM 的存内处理（DRAM-PIM）近年来获得了商业上的显著关注。然而，将其集成用于深度学习加速存在固有的挑战。现有 DRAM-PIM 的计算能力有限，主要适用于逐元素算子与 GEMV 算子。遗憾的是，在大多数 DNN 负载中这些算子仅占执行时间的一小部分。现有系统仍需要强大的主机来处理相当一部分计算密集的算子。为拓展商用 DRAM-PIM 在加速深度学习方面的适用性，我们提出一个新颖的 PIM-DL 框架。PIM-DL 的理念是用查找表（LUT）替代线性层中计算密集的 GEMM 运算。这种基于 LUT 的神经网络（LUT-NN）大幅减少了 DNN 推理中的乘法，使其适合在 DRAM-PIM 上高效执行。为了准确地将 DNN 转换为 LUT-NN 并达到最优的推理服务性能，我们首先引入一种增强的 LUT-NN（eLUT-NN）算法用于模型校准，然后提出一个 Auto-Tuner，能够优化不同 DRAM-PIM 平台上的映射参数。我们在现成的 UPMEM PIM-DIMM 产品以及模拟的 HBM-PIM/AiM 平台上，跨多种当代 DNN 负载评估了 PIM-DL。与在 DRAM-PIM 上基于 GEMM 的推理相比，PIM-DL 取得 22.6×~37.1× 的加速。与基于 CPU/GPU 的推理相比，PIM-DL 最高取得 3.54×/1.20× 的加速。

## 英文关键词

near-memory processing ; machine learning

## 中文关键词

近存处理；机器学习

[返回 Session 6B](index.md) · [ASPLOS 2024 主页](../index.md)