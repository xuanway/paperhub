---
title: "RAHP: A Redundancy-aware Accelerator for High-performance Hypergraph Neural Network"
description: "MICRO 2024 · Session 9A · RAHP：面向高性能超图神经网络的红冗余感知加速器"
tags:
  - "MICRO2024"
  - "HyperGNN"
  - "Redundancy-aware"
  - "Accelerator"
---

# RAHP: A Redundancy-aware Accelerator for High-performance Hypergraph Neural Network

**中文标题：** RAHP：面向高性能超图神经网络的红冗余感知加速器

**所属 Session：** [Session 9A](index.md) · [MICRO 2024](../index.md)

**作者：** Hui Yu, Yu Zhang, Ligang He, Yingqi Zhao, Xintao Li, Ruida Xin, Jin Zhao, Xiaofei Liao, Haikun Liu, Bingsheng He, Hai Jin

**来源：** MICRO 2024，pp. 1264–1277；[DOI](https://doi.org/10.1109/MICRO61859.2024.00094)

## 英文摘要

Hypergraph Neural Network (HyperGNN) has emerged as a potent methodology for dissecting intricate multilateral connections among various entities. Current software/hardware solutions leverage a sequential execution model that relies on hyperedge and vertex indices for conducting standard matrix operations for HyperGNN inference. Yet, they are impeded by the dual challenges of redundant computation and irregular memory access overheads. This is primarily due to the frequent and repetitive access and updating of a number of feature vectors corresponding to the same hyperedges and vertices. To address these challenges, we propose the first redundancy-aware accelerator, RAHP, which enables high performance execution of HyperGNN inference. Specifically, we present a redundancy-asynchronous execution approach to the accelerator design for HyperGNN to reduce redundant computations and off-chip memory accesses. To unveil opportunities for data reuse and unlock the parallelism that existing HyperGNN solutions fail to capture, it prioritizes vertices with the highest degree as roots, prefetching other vertices along the hypergraph structure to capture the common vertices among multiple hyperedges, and synchronizing the computations of hyperedges and vertices in real-time. By such means, this facilitates the concurrent processing of relevant hyperedge and vertex computations of the common vertices along the hypergraph topology, resulting in smaller redundant computations overhead. Furthermore, by efficiently caching intermediate results of the common vertices, it curtails memory traffic and off-chip communications. To fully harness the performance potential of our proposed approach in the accelerator, RAHP incorporates a topology-driven data loading mechanism to minimize off-chip memory accesses on the fly. It is also endowed with an adaptive data synchronization scheme to mitigate the effects of conflicting updates of both hyperedges and vertices. Moreover, RAHP employs the similarity-based data caching strategy to further mitigate the overhead of redundant data transfers. We have implemented and assessed RAHP on a Xilinx Alveo U280 FPGA card. Experimental evaluations demonstrate that RAHP achieves average speedups of 439.2x and 64.7x for HyperGNN inference, alongside average energy savings of 542.8x and 84.2x, compared to the cutting-edge software-based HyperGNN implementations on Intel Xeon CPUs and NVIDIA A100 GPUs, respectively. Additionally, in the realm of HyperGNN inference, RAHP secures average speedups of 7.8x, 5.4x, and 3.8x, and average energy savings of 10.2x, 8.9x, and 6.5x over the foremost GNN accelerators, i.e., FlowGNN, LL-GNN, and ReGNN, respectively.

## 中文摘要

超图神经网络（HyperGNN）已成为剖析各类实体之间错综多边关联的有力方法。当前的软硬件方案采用顺序执行模型，依赖超边与顶点索引来执行标准矩阵运算以完成 HyperGNN 推理。然而，这些方案受冗余计算与不规则访存开销的双重挑战所制约，主要原因在于：对应于同一超边与顶点的若干特征向量被频繁且重复地访问与更新。为应对这些挑战，我们提出首个冗余感知加速器 RAHP，可实现 HyperGNN 推理的高性能执行。具体而言，我们面向 HyperGNN 的加速器设计提出一种冗余异步执行方法，以减少冗余计算与片外访存。为揭示数据复用机会并释放既有 HyperGNN 方案未能捕获的并行度，它以度数最高的顶点为根，沿超图结构预取其他顶点以捕获多个超边之间的共同顶点，并实时同步超边与顶点的计算。由此，沿超图拓扑对共同顶点相关的超边与顶点计算进行并发处理，降低了冗余计算开销。此外，通过高效缓存共同顶点的中间结果，它减少了内存流量与片外通信。为在加速器中充分发挥所提方法的性能潜力，RAHP 引入拓扑驱动的数据加载机制，以就地最小化片外访存；它还配备自适应数据同步方案，以缓解超边与顶点冲突更新带来的影响。此外，RAHP 采用基于相似度的数据缓存策略，进一步降低冗余数据传输开销。我们在 Xilinx Alveo U280 FPGA 卡上实现并评估了 RAHP。实验评估表明，相比 Intel Xeon CPU 与 NVIDIA A100 GPU 上最先进的基于软件的 HyperGNN 实现，RAHP 对 HyperGNN 推理平均分别取得 439.2× 与 64.7× 加速，并平均节能 542.8× 与 84.2×。此外，在 HyperGNN 推理领域，RAHP 相比最前沿的 GNN 加速器 FlowGNN、LL-GNN 与 ReGNN 平均分别取得 7.8×、5.4×、3.8× 加速以及 10.2×、8.9×、6.5× 节能。

## 英文关键词

HyperGNN; redundancy-aware; accelerator

## 中文关键词

超图神经网络；冗余感知；加速器

[返回 Session 9A](index.md) · [MICRO 2024 主页](../index.md)
