---
title: "SWAT: Scalable and Efficient Window Attention-based Transformers Acceleration on FPGAs"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · SWAT：面向 FPGA 的可扩展高效窗口注意力 Transformer 加速"
tags:
  - "DAC2024"
  - "Window Attention"
  - "Transformer Acceleration"
  - "FPGA Accelerator"
---

# SWAT: Scalable and Efficient Window Attention-based Transformers Acceleration on FPGAs

**中文标题：** SWAT：面向 FPGA 的可扩展高效窗口注意力 Transformer 加速

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Zhenyu Bai, Pranav Dangi, Huize Li, Tulika Mitra

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a93；[DOI](https://doi.org/10.1145/000000.0000000)

## 英文摘要

Efficiently supporting long context length is crucial for Transformer models. The quadratic complexity of the self-attention computation plagues traditional Transformers. Sliding window-based static sparse attention mitigates the problem by limiting the attention scope of the input tokens, reducing the theoretical complexity from quadratic to linear. Although the sparsity induced by window attention is highly structured, it does not align perfectly with the microarchitecture of the conventional accelerators, leading to suboptimal implementation. In response, we propose a dataflow-aware FPGA-based accelerator design, SWAT, that efficiently leverages the sparsity to achieve scalable performance for long input. The proposed microarchitecture is based on a design that maximizes data reuse by using a combination of row-wise dataflow, kernel fusion optimization, and an input-stationary design considering the distributed memory and computation resources of FPGA. Consequently, it achieves up to 22× and 5.7× improvement in latency and energy efficiency compared to the baseline FPGA-based accelerator and 15× energy efficiency compared to GPU-based solution.

## 中文摘要

高效支持长上下文长度对 Transformer 模型至关重要。自注意力计算的二次复杂度困扰着传统 Transformer。基于滑动窗口的静态稀疏注意力通过限制输入 token 的注意力范围来缓解该问题，将理论复杂度从二次降低为线性。尽管窗口注意力所引入的稀疏性高度结构化，但它与传统加速器的微架构并不完美契合，导致实现效果次优。为此，我们提出一种数据流感知的基于 FPGA 的加速器设计 SWAT，它高效利用该稀疏性，以实现面向长输入的可扩展性能。所提出的微架构通过结合逐行（row-wise）数据流、内核融合优化以及考虑 FPGA 分布式内存与计算资源的输入驻留（input-stationary）设计，最大化数据复用。因此，与基于 FPGA 的基线加速器相比，它在延迟和能效上分别实现了最高 22× 和 5.7× 的提升，与基于 GPU 的方案相比能效提升 15×。

## 英文关键词

Window Attention ; Transformer Acceleration ; FPGA Accelerator ; Static Sparse Attention ; Dataflow-Aware Design

## 中文关键词

窗口注意力；Transformer 加速；FPGA 加速器；静态稀疏注意力；数据流感知设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
