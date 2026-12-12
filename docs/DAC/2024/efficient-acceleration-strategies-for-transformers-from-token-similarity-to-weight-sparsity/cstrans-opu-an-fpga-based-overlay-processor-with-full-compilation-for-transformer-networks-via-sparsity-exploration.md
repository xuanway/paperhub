---
title: "CSTrans-OPU: An FPGA-based Overlay Processor with Full Compilation for Transformer Networks via Sparsity Exploration"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · CSTrans-OPU：一种基于 FPGA 的、通过稀疏性探索为 Transformer 网络提供完整编译的覆盖处理器"
tags:
  - "DAC2024"
  - "FPGA overlay processor"
  - "multi-precision PE array"
  - "DSP packing"
---

# CSTrans-OPU: An FPGA-based Overlay Processor with Full Compilation for Transformer Networks via Sparsity Exploration

**中文标题：** CSTrans-OPU：一种基于 FPGA 的、通过稀疏性探索为 Transformer 网络提供完整编译的覆盖处理器

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Yueyin Bai, Keqing Zhao, Yang Liu, Hongji Wang, Hao Zhou, Xiaoxing Wu, Jun Yu, Kun Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a263；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

A few overlay processors for transformer networks emerge to achieve reconfigurable architectures and dynamic instructions. However, these processors consistently neglect exploring network sparsity, while existing sparse accelerators inefficiently utilize resources with separate computation parts. Furthermore, mainstream compilers for instruction generation are intricate and demand significant engineering efforts. In this work, we propose CSTrans-OPU, an FPGA-based overlay processor with full compilation for transformer networks via sparsity exploration. Specifically, we customize a multi-precision processing element (PE) array with DSP-packing for unified computation format with full resource utilization. Additionally, the introduced sorting and computation mode selection modules make it possible to explore the token sparsity. Moreover, equipped with a user-friendly compiler, CSTrans-OPU enables model parsing, operation fusion, model quantization, instruction generation and reordering directly from model files. Experimental results show that CSTrans-OPU achieves 6.92-20.06× speedup and 182.48× higher energy efficiency compared with CPU, and 1.47-3.85× latency reduction with 4.63-52.53× better energy efficiency compared with GPU. Furthermore, we observe up to 4.28× better latency and 4.94× higher energy efficiency compared with previously customized accelerators, and can be up to 1.93× faster and 4.39× more energy efficient than FPGA processors. To the best of our knowledge, our CSTrans-OPU is the first overlay processor for transformer networks considering sparsity.

## 中文摘要

目前已有少数面向 Transformer 网络的覆盖处理器出现，以实现可重构架构与动态指令。然而，这些处理器始终忽略了网络稀疏性的探索，而现有稀疏加速器由于采用分离的计算部件，无法高效利用资源。此外，用于生成指令的主流编译器过于复杂，需要投入大量工程工作。在本工作中，我们提出 CSTrans-OPU，一种基于 FPGA 的覆盖处理器，通过稀疏性探索为 Transformer 网络提供完整编译。具体而言，我们定制了一个多精度处理单元（PE）阵列，采用 DSP 打包，以实现统一的计算格式与完全的资源利用。此外，所引入的排序与计算模式选择模块使探索 token 稀疏性成为可能。而且，配备一个易用的编译器，CSTrans-OPU 能够直接从模型文件实现模型解析、算子融合、模型量化、指令生成与重排序。实验结果表明，与 CPU 相比，CSTrans-OPU 取得了 6.92-20.06× 的加速和 182.48× 的能效提升；与 GPU 相比，实现了 1.47-3.85× 的延迟降低和 4.63-52.53× 的能效提升。此外，我们观察到与先前定制加速器相比，延迟最多改善 4.28×、能效最高提升 4.94×；与 FPGA 处理器相比，可快至 1.93×、能效高至 4.39×。据我们所知，CSTrans-OPU 是首个考虑稀疏性的 Transformer 网络覆盖处理器。

## 英文关键词

FPGA overlay processor ; multi-precision PE array ; DSP packing ; token sparsity ; transformer compilation

## 中文关键词

FPGA 覆盖处理器；多精度 PE 阵列；DSP 打包；token 稀疏性；Transformer 编译

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
