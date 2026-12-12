---
title: "ViT-slice: End-to-end Vision Transformer Accelerator with Bit-slice Algorithm"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · ViT-slice：采用位切片算法的端到端 Vision Transformer 加速器"
tags:
  - "DAC2024"
  - "Vision Transformer accelerator"
  - "bit-slice compression"
  - "bit-slice dot product"
---

# ViT-slice: End-to-end Vision Transformer Accelerator with Bit-slice Algorithm

**中文标题：** ViT-slice：采用位切片算法的端到端 Vision Transformer 加速器

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Dongjin Shin, Insu Choi, Joon-Sung Yang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a227；[DOI](https://doi.org/10.1145/3649329.3655955)

## 英文摘要

Vision Transformers have demonstrated remarkable performance in various vision tasks. However, general-purpose processors, such as CPUs and GPUs, face challenges in efficiently handling the inference of Vision Transformers. To address the issue, prior works have focused on accelerating only attention due to its high computational cost in NLP Transformers. In contrast, Vision Transformers demonstrate a higher computational cost due to linear modules such as linear transformation, linear projection and Feed-Forward Network (FFN), compared to attention. In this paper, we present ViT-slice, an algorithm-architecture co-design that enhances end-to-end performance and energy efficiency by optimizing not only attention but also linear modules. At the algorithm level, we propose bit-slice compression that avoids storing the redundant most significant bits (MSBs). Additionally, we present bit-slice dot product with early skip to efficiently compute the dot product using bit-sliced data. To enable early skip during the dot product computation, we leverage a trainable threshold. On the hardware level, we introduce a specialized bit-slice dot product unit (BSDPU) to efficiently process the bit-slice dot product with early skip algorithm. Additionally, we present a bit-slice encoder and decoder for on-chip bit-slice compression. ViT-slice achieves 244×, 35.3×, 16.8×, 10.4×, 5.0× end- to-end speedup over Xeon CPU, EdgeGPU, TITAN Xp GPU, Sanger accelerator and ViTCoD accelerator, respectively.

## 中文摘要

Vision Transformer 已在各类视觉任务中展现出卓越的性能。然而，CPU 和 GPU 等通用处理器在高效处理 Vision Transformer 的推理时面临挑战。为解决该问题，先前工作由于注意力在 NLP Transformer 中的高计算开销而仅关注注意力的加速。相比之下，Vision Transformer 由于线性变换、线性投影和前馈网络（FFN）等线性模块，其计算开销比注意力更高。本文提出 ViT-slice，一种算法-架构协同设计，通过不仅优化注意力还优化线性模块，提升端到端性能和能效。在算法层面，我们提出位切片压缩，避免存储冗余的最高有效位（MSB）。此外，我们提出带提前跳过的位切片点积，利用位切片数据高效地计算点积。为在点积计算过程中实现提前跳过，我们利用了一个可训练的阈值。在硬件层面，我们引入专用的位切片点积单元（BSDPU），以高效处理带提前跳过算法的位切片点积。此外，我们提出了用于片上位切片压缩的位切片编码器和解码器。ViT-slice 相较于 Xeon CPU、EdgeGPU、TITAN Xp GPU、Sanger 加速器和 ViTCoD 加速器分别实现了 244×、35.3×、16.8×、10.4×、5.0× 的端到端加速。

## 英文关键词

Vision Transformer accelerator ; bit-slice compression ; bit-slice dot product ; early skip ; algorithm-architecture co-design

## 中文关键词

Vision Transformer 加速器；位切片压缩；位切片点积；提前跳过；算法-架构协同设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
