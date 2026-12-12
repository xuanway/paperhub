---
title: "FNM-Trans: Efficient FPGA-based Transformer Architecture with Full N:M Sparsity"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · FNM-Trans：面向完全 N:M 稀疏性的高效 FPGA Transformer 架构"
tags:
  - "DAC2024"
  - "Algorithm–hardware codesign"
  - "Transformer"
  - "FPGA"
---

# FNM-Trans: Efficient FPGA-based Transformer Architecture with Full N:M Sparsity

**中文标题：** FNM-Trans：面向完全 N:M 稀疏性的高效 FPGA Transformer 架构

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Manting Zhang, Jialin Cao, Kejia Shi, Keqing Zhao, Genhao Zhang, Jun Yu, Kun Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a191；[DOI](https://doi.org/10.1145/3649329.3656497)

## 英文摘要

Transformer models have become popular in various AI applications due to their exceptional performance. However, their impressive performance comes with significant computing and memory costs, hindering efficient deployment of Transformer-based applications. Many solutions focus on leveraging sparsity in weight matrix and attention computation. However, previous studies fail to exploit unified sparse pattern to accelerate all three modules of Transformer (QKV generation, attention computation and FFN). In this paper, we propose FNM-Trans, an adaptable and efficient algorithm-hardware co-design aimed at optimizing all three modules of the Transformer by fully harnessing 𝑁 : 𝑀 sparsity. At the algorithm level, we fully explore the interplay of dynamic pruning with static pruning under high 𝑁 : 𝑀 sparsity. At the hardware level, we develop a dedicated hardware architecture featuring a custom computing engine and a softmax module, tailored to support varying levels of 𝑁 : 𝑀 sparsity. Experiment results show that, our algorithm optimizes accuracy by 11.03% under 2:16 attention sparsity and 4:16 weight sparsity, compared to other methods. Additionally, FNM-Trans achieves speedups of 27.13× and 21.24× over Intel i9-9900X and NVIDIA RTX 2080 Ti, respectively, and outpaces current FPGA-based Transformers by 1.88× to 36.51×.

## 中文摘要

Transformer 模型因其卓越的性能而在各类 AI 应用中广受欢迎。然而，其优异性能伴随着显著的计算与内存开销，阻碍了基于 Transformer 的应用的高效部署。许多解决方案专注于利用权重矩阵和注意力计算中的稀疏性。然而，先前的研究未能利用统一的稀疏模式来加速 Transformer 的全部三个模块（QKV 生成、注意力计算和前馈网络 FFN）。本文提出 FNM-Trans，一种具有适应性与高效性的算法-硬件协同设计，旨在通过充分利用 N:M 稀疏性来优化 Transformer 的全部三个模块。在算法层面，我们充分探索了高 N:M 稀疏性下动态剪枝与静态剪枝之间的相互作用。在硬件层面，我们开发了一种专用硬件架构，具有定制的计算引擎和 softmax 模块，专门用于支持不同级别的 N:M 稀疏性。实验结果表明，在 2:16 注意力稀疏性和 4:16 权重稀疏性下，与其他方法相比，我们的算法将精度提升了 11.03%。此外，FNM-Trans 相较于 Intel i9-9900X 和 NVIDIA RTX 2080 Ti 分别实现了 27.13× 和 21.24× 的加速，并比现有基于 FPGA 的 Transformer 快 1.88× 至 36.51×。

## 英文关键词

Algorithm–hardware codesign ; Transformer ; FPGA ; N:M sparsity ; dynamic pruning

## 中文关键词

算法–硬件协同设计；Transformer；FPGA；N:M 稀疏性；动态剪枝

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
