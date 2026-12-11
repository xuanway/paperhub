---
title: "LoAS: Fully Temporal-Parallel Dataflow for Dual-Sparse Spiking Neural Networks"
description: "MICRO 2024 · Session 7C · LoAS：面向双重稀疏 SNN 的全时间并行数据流"
tags:
  - "MICRO2024"
  - "SNN"
  - "Dual-Sparsity"
  - "Dataflow"
---

# LoAS: Fully Temporal-Parallel Dataflow for Dual-Sparse Spiking Neural Networks

**中文标题：** LoAS：面向双重稀疏 SNN 的全时间并行数据流

**所属 Session：** [Session 7C](index.md) · [MICRO 2024](../index.md)

**作者：** Ruokai Yin, Youngeun Kim, Di Wu, Priyadarshini Panda

**来源：** MICRO 2024，pp. 1107–1121；[DOI](https://doi.org/10.1109/MICRO61859.2024.00084)

## 英文摘要

Spiking Neural Networks (SNNs) have gained significant research attention over the past decade due to their potential for enabling resource-constrained edge devices. While existing SNN accelerators efficiently process sparse spikes with dense weights, the opportunities for accelerating SNNs with sparse weights, referred to as dual-sparsity, remain underexplored. In this work, we focus on accelerating dual-sparse SNNs, particularly on their core operation: sparse-matrix-sparse-matrix multiplication (spMspM). Our observations reveal that executing a dual-sparse SNN on existing spMspM accelerators designed for dual-sparse Artificial Neural Networks (ANNs) results in sub-optimal efficiency. The main challenge is that SNNs, which naturally process multiple timesteps, introducing an additional loop in ANN spMspM, leading to longer latency and more memory traffic. To address this issue, we propose a fully temporal-parallel (FTP) dataflow that minimizes data movement across timesteps and reduces the end-to-end latency of dual-sparse SNNs. To enhance the efficiency of the FTP dataflow, we introduce an FTP-friendly spike compression mechanism that efficiently compresses single-bit spikes and ensures contiguous memory access. Additionally, we propose an FTP-friendly inner-join circuit that reduces the cost of expensive prefix-sum circuits with negligible throughput penalties. These innovations are encapsulated in LoAS, a low-latency inference accelerator for dual-sparse SNNs. Running dual-sparse SNN workloads on LoAS demonstrates significant speedup (up to 8.51×) and energy reduction (up to 3.68×) compared to prior dual-sparse accelerators.

## 中文摘要

脉冲神经网络（SNN）因有望支撑资源受限的边缘设备，在过去十年间获得了大量研究关注。现有 SNN 加速器能高效处理“稀疏脉冲 × 稠密权重”的情形，而针对权重也稀疏（即双重稀疏，dual-sparsity）的 SNN 加速机会仍未被充分探索。本工作聚焦于加速双重稀疏 SNN，尤其是其核心运算：稀疏矩阵 × 稀疏矩阵乘法（spMspM）。我们的观察表明，在面向双重稀疏人工神经网络（ANN）设计的既有 spMspM 加速器上执行双重稀疏 SNN，效率并不理想。主要挑战在于：SNN 天然要处理多个时间步，这为 ANN 的 spMspM 引入了额外一层循环，从而导致更长的时延与更多的内存流量。为解决该问题，我们提出一种全时间并行（fully temporal-parallel，FTP）数据流，最小化跨时间步的数据移动，并降低双重稀疏 SNN 的端到端时延。为提升 FTP 数据流的效率，我们引入一种对 FTP 友好的脉冲压缩机制，可高效压缩单比特脉冲并确保连续内存访问。此外，我们提出一种对 FTP 友好的内连接（inner-join）电路，以可忽略的吞吐代价降低昂贵的预求和（prefix-sum）电路成本。这些创新被整合进 LoAS——一个面向双重稀疏 SNN 的低时延推理加速器。在 LoAS 上运行双重稀疏 SNN 工作负载，相比此前的双重稀疏加速器展现出显著的加速（最高 8.51×）与能耗降低（最高 3.68×）。

## 英文关键词

SNNs; dual-sparsity; dataflow; accelerator

## 中文关键词

脉冲神经网络；双重稀疏；数据流；加速器

[返回 Session 7C](index.md) · [MICRO 2024 主页](../index.md)
