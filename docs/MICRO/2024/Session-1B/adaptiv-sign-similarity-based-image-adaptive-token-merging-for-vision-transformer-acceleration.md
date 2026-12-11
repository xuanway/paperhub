---
title: "AdapTiV: Sign-Similarity Based Image-Adaptive Token Merging for Vision Transformer Acceleration"
description: "MICRO 2024 · Session 1B · AdapTiV：基于符号相似度的图像自适应令牌合并视觉 Transformer 加速器"
tags:
  - "MICRO2024"
  - "Vision Transformer"
  - "Token Merging"
  - "Hardware-Software Co-Design"
---

# AdapTiV: Sign-Similarity Based Image-Adaptive Token Merging for Vision Transformer Acceleration

**中文标题：** AdapTiV：基于符号相似度的图像自适应令牌合并视觉 Transformer 加速器

**所属 Session：** [Session 1B](index.md) · [MICRO 2024](../index.md)

**作者：** Seungjae Yoo, Hangyeol Kim, Joo-Young Kim

**来源：** MICRO 2024，pp. 64–77；[DOI](https://doi.org/10.1109/MICRO61859.2024.00015)

## 英文摘要

The advent of Vision Transformers (ViT) has set a new performance leap in computer vision by leveraging self-attention mechanisms. However, the computational efficiency of ViTs is limited by the quadratic complexity of self-attention and redundancy among image tokens. To address these issues, token merging strategies have been explored to reduce input size by merging similar tokens. Nonetheless, implementing token merging presents a degradation of latency performance due to its two factors: inefficient computations and fixed merge rate nature. This paper introduces AdapTiV, a novel hardware-software co-designed accelerator that accelerates ViTs through image-adaptive token merging, effectively addressing the aforementioned challenges. Under the design philosophy of reducing the overhead of token merging and concealing its latency within the Layer Normalization (LN) process, AdapTiV incorporates algorithmic innovations such as Local Matching, which restricts the search space for token merging, thereby reducing the computational complexity; Sign Similarity, which simplifies the calculation of similarity between tokens; and Dynamic Merge Rate, which enables image-adaptive token merging. Additionally, the hardware component that supports AdapTiV's algorithms, named the Adaptive Token Merging Engine, employs Sign-Driven Scheduling to conceal the overhead of token merging effectively. This engine integrates submodules such as a Sign Similarity Computing Unit, which calculates the similarity between tokens using a newly introduced similarity metric; a Sign Scratchpad, which is a lightweight, image-width-sized memory that stores previous tokens; a Sign Scratchpad Managing Unit, which controls the Sign Scratchpad; and a Token Integration Map to facilitate efficient, image-adaptive token merging. Our evaluations demonstrate that AdapTiV achieves, on average, 309.4×, 18.4×, 89.8×, 6.3× speedups and 262.1×, 21.5×, 496.6×, 11.2× improvements in energy efficiency over edge CPUs, edge GPUs, server CPUs, and server GPUs, while maintaining an accuracy loss below 1% without additional training.

## 中文摘要

视觉 Transformer（ViT）凭借自注意力机制使计算机视觉性能实现了新的跃升。然而，ViT 的计算效率受限于自注意力的二次复杂度以及图像令牌之间的冗余。为解决这些问题，已有研究探索令牌合并策略，通过合并相似令牌来缩小输入规模。但是，令牌合并的实现会因其两个因素而降低时延性能：计算效率低下与合并率固定不变。本文提出 AdapTiV，一种新颖的软硬件协同设计加速器，通过图像自适应令牌合并加速 ViT，有效应对上述挑战。其设计理念是在层归一化（LN）过程中降低令牌合并开销并隐藏其延迟；在这一理念下，AdapTiV 融合了多项算法创新：Local Matching 限制令牌合并的搜索空间，从而降低计算复杂度；Sign Similarity 简化令牌间相似度的计算；Dynamic Merge Rate 实现图像自适应的令牌合并。此外，支撑这些算法的硬件部件名为自适应令牌合并引擎（Adaptive Token Merging Engine），它采用符号驱动调度（Sign-Driven Scheduling）来有效隐藏令牌合并开销。该引擎集成了多个子模块：符号相似度计算单元，采用新引入的相似度度量计算令牌间相似度；符号暂存器（Sign Scratchpad），一种轻量级、宽度等同于图像宽度的存储器，用于存放先前的令牌；符号暂存器管理单元，负责控制符号暂存器；以及令牌整合映射表（Token Integration Map），以支持高效的图像自适应令牌合并。评估表明，AdapTiV 相较于边缘 CPU、边缘 GPU、服务器 CPU 与服务器 GPU，平均分别取得 309.4×、18.4×、89.8×、6.3× 的加速以及 262.1×、21.5×、496.6×、11.2× 的能效提升，同时在无需额外训练的情况下保持低于 1% 的精度损失。

## 英文关键词

Vision Transformer; token merging; sign similarity; image-adaptive; hardware-software co-design

## 中文关键词

视觉 Transformer；令牌合并；符号相似度；图像自适应；软硬件协同设计

[返回 Session 1B](index.md) · [MICRO 2024 主页](../index.md)
