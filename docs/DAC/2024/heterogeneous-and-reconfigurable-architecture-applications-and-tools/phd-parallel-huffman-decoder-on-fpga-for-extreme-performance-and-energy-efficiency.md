---
title: "PHD: Parallel Huffman Decoder on FPGA for Extreme Performance and Energy Efficiency"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · PHD：面向极致性能与能效的 FPGA 并行 Huffman 解码器"
tags:
  - "DAC2024"
  - "Huffman Decoder"
  - "Accelerator"
  - "FPGA"
---

# PHD: Parallel Huffman Decoder on FPGA for Extreme Performance and Energy Efficiency

**中文标题：** PHD：面向极致性能与能效的 FPGA 并行 Huffman 解码器

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Yunkun Liao, Jingya Wu, Wenyan Lu, Xiaowei Li, Guihai Yan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a6；[DOI](https://doi.org/10.1145/3649329.3655967)

## 英文摘要

Huffman decoding is crucial in data compression, and the selfsynchronization-based parallel decoding algorithm enables subsequencelevel parallelism. This paper introduces PHD, the first accelerator designed for self-synchronization-based parallel Huffman decoding on a Field-Programmable Gate Array (FPGA). Designing PHD poses challenges, including managing fine-grained parallelism, addressing limited on-chip memory, and handling inter-codeword dependency. PHD incorporates bit-level, subsequence-level, and tile-level parallelism, utilizes hybrid memory to store the codebook efficiently, and introduces the ONCE MORE optimization to reduce decoding loop iterations. Experimental results demonstrate that PHD outperforms the state-of-the-art GPU-based baseline regarding latency (9.4X to 12.8X reduction) and energy consumption (12.4X to 18.2X reduction).

## 中文摘要

Huffman 解码在数据压缩中至关重要，而基于自同步（self-synchronization）的并行解码算法可实现子序列级并行。本文介绍 PHD，这是首个在现场可编程门阵列（FPGA）上针对基于自同步的并行 Huffman 解码所设计的加速器。设计 PHD 面临诸多挑战，包括管理细粒度并行、应对有限的片上存储以及处理码字间依赖关系。PHD 融合了比特级、子序列级与瓦片（tile）级并行，采用混合存储以高效存放码本，并引入 ONCE MORE 优化以减少解码循环迭代次数。实验结果表明，PHD 在延迟（降低 9.4X 至 12.8X）和能耗（降低 12.4X 至 18.2X）方面均优于最先进的基于 GPU 的基线方案。

## 英文关键词

Huffman Decoder ; Accelerator ; FPGA ; Parallel Algorithm ; Self-Synchronization

## 中文关键词

Huffman 解码器；加速器；FPGA；并行算法；自同步

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
