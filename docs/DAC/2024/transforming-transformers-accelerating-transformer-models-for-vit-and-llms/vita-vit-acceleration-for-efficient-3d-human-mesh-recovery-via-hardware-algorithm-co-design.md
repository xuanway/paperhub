---
title: "VITA: ViT Acceleration for Efficient 3D Human Mesh Recovery via Hardware-Algorithm Co-Design"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · VITA：通过硬件-算法协同设计实现高效 3D 人体网格恢复的 ViT 加速"
tags:
  - "DAC2024"
  - "vision transformer"
  - "3D human mesh recovery"
  - "average pooling attention"
---

# VITA: ViT Acceleration for Efficient 3D Human Mesh Recovery via Hardware-Algorithm Co-Design

**中文标题：** VITA：通过硬件-算法协同设计实现高效 3D 人体网格恢复的 ViT 加速

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Shilin Tian, Chase Szafranski, Ce Zheng, Fan Yao, Ahmed Louri, Chen Chen, Hao Zheng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a274；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Vision Transformers (ViTs) have emerged as a promising solution to enable efficient 3D Human Mesh Recovery (HMR) in augmented and virtual reality (AR/VR) applications. Despite many advancements in algorithm design, it remains a challenge to efficiently accelerate ViT-based HMR due to high computational complexity, substantial memory footprint, and compromised data locality. In this paper, we propose VITA, a hardware and algorithm co-design framework for ViT-based HMR with improved performance and energy efficiency. Specifically, on the algorithm side, we propose an average pooling model to replace conventional multi-head attention, which is further optimized with improved data locality. On the hardware side, we propose an accelerator architecture that can efficiently support various dataflows and computations demanded by pooling, normalization, and convolution operations. We evaluate the proposed VITA, and the evaluation result shows that the proposed VITA design can achieve 5.05× and 69.12× speedups on average over the state-of-the-art GPUs and CPUs on HMR tasks.

## 中文摘要

视觉 Transformer（ViT）已成为在增强现实与虚拟现实（AR/VR）应用中实现高效 3D 人体网格恢复（HMR）的一种有前景的方案。尽管算法设计已有许多进展，但受限于高计算复杂度、庞大的内存占用以及受损的数据局部性，高效加速基于 ViT 的 HMR 仍是一项挑战。本文提出 VITA，一个面向基于 ViT 的 HMR 的硬件与算法协同设计框架，具有更好的性能和能效。具体而言，在算法侧，我们提出一种平均池化模型来替代传统的多头注意力，并通过改善数据局部性对其进一步优化。在硬件侧，我们提出一种加速器架构，能够高效支持池化、归一化和卷积运算所要求的各种数据流与计算。我们评估了所提出的 VITA，评估结果表明，所提出的 VITA 设计在 HMR 任务上相较最先进的 GPU 和 CPU 平均可分别实现 5.05× 和 69.12× 的加速。

## 英文关键词

vision transformer ; 3D human mesh recovery ; average pooling attention ; accelerator architecture ; hardware-algorithm co-design

## 中文关键词

视觉 Transformer；3D 人体网格恢复；平均池化注意力；加速器架构；硬件-算法协同设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
