---
title: "hZCCL: Accelerating Collective Communication with Co-Designed Homomorphic Compression"
description: "SC 2024 · Scale–Out Interconnects · hZCCL：以协同设计的同态压缩加速集合通信"
tags:
  - "SC2024"
  - "Data Compression"
  - "Data Movement and Memory"
  - "Distributed Computing"
---

# hZCCL: Accelerating Collective Communication with Co-Designed Homomorphic Compression

**中文标题：** hZCCL：以协同设计的同态压缩加速集合通信

**所属 Session：** [Scale–Out Interconnects](index.md) · [SC 2024](../index.md)

**作者：** Jiajun Huang, Sheng Di, Xiaodong Yu, Yujia Zhai, Jinyang Liu, Zizhe Jian, Xin Liang, Kai Zhao, Xiaoyi Lu, Zizhong Chen, Franck Cappello, Yanfei Guo, Rajeev Thakur

**来源：** SC 2024，pp. 1666–1680；[DOI](https://doi.org/10.1109/SC41406.2024.00110)

## 英文摘要

As network bandwidth struggles to keep up with rapidly growing computing capabilities, the efficiency of collective communication has become a critical challenge for exa-scale distributed and parallel applications. Traditional approaches directly utilize error-bounded lossy compression to accelerate collective computation operations, exposing unsatisfying performance due to the expensive decompression-operationcompression (DOC) workflow. To address this issue, we present a first-ever homomorphic compression-communication co-design, hZCCL, which enables operations to be performed directly on compressed data, saving the cost of time-consuming decompression and recompression. In addition to the co-design framework, we build a light-weight compressor, optimized specifically for multi-core CPU platforms. We also present a homomorphic compressor with a runtime heuristic to dynamically select efficient compression pipelines for reducing the cost of DOC handling. We evaluate hZCCL with up to 512 nodes and across five application datasets. The experimental results demonstrate that our homomorphic compressor achieves a CPU throughput of up to 379.08 GB/s, surpassing the conventional DOC workflow by up to 36.53×. Moreover, our hZCCL-accelerated collectives outperform two state-of-the-art baselines, delivering speedups of up to 2.12× and 6.77× compared to original MPI collectives in single-thread and multi-thread modes, respectively, while maintaining data accuracy.

## 中文摘要

随着网络带宽难以跟上快速增长的算力，集合通信的效率已成为百亿亿次规模分布式与并行应用的关键挑战。传统方法直接使用误差有界的有损压缩来加速集合计算操作，但由于解压-运算-压缩（DOC）工作流开销高昂，其性能并不令人满意。为解决这一问题，我们提出首个同态压缩与通信协同设计 hZCCL，它使操作能够直接在对压缩数据上执行，节省了耗时的解压与再压缩开销。除协同设计框架外，我们还构建了一个专为多核 CPU 平台优化的轻量级压缩器。我们还提出一种带运行时启发式的同态压缩器，可动态选择高效的压缩流水线以降低 DOC 处理开销。我们在多达 512 个节点、五个应用数据集上评估了 hZCCL。实验结果表明，我们的同态压缩器在 CPU 上实现了高达 379.08 GB/s 的吞吐量，相比传统 DOC 工作流提升高达 36.53×。此外，我们的 hZCCL 加速集合操作优于两个最先进的基线，在单线程和多线程模式下相比原始 MPI 集合操作分别实现高达 2.12× 和 6.77× 的加速，同时保持数据精度。

## 英文关键词

Collective Communication, Homomorphic Compression, Distributed Computing, Parallel Algorithm

## 中文关键词

集合通信；同态压缩；分布式计算；并行算法

[返回 Scale–Out Interconnects](index.md) · [SC 2024 主页](../index.md)
