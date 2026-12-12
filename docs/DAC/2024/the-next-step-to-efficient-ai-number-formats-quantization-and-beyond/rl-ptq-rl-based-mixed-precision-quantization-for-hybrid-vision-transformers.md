---
title: "RL-PTQ: RL-based Mixed Precision Quantization for Hybrid Vision Transformers"
description: "DAC 2024 · The Next Step to Efficient AI: Number Formats, Quantization and Beyond · RL-PTQ：面向混合视觉 Transformer 的基于 RL 的混合精度量化"
tags:
  - "DAC2024"
  - "post-training quantization"
  - "reinforcement learning"
  - "hybrid vision transformers"
---

# RL-PTQ: RL-based Mixed Precision Quantization for Hybrid Vision Transformers

**中文标题：** RL-PTQ：面向混合视觉 Transformer 的基于 RL 的混合精度量化

**所属 Session：** [The Next Step to Efficient AI: Number Formats, Quantization and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Eunji Kwon, Minxuan Zhou, Weihong Xu, Tajana Rosing, Seokhyeong Kang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a79；[DOI](https://doi.org/10.1145/3649329.3656231)

## 英文摘要

Existing quantization approaches incur significant accuracy loss when compressing hybrid convolution and transformer models with low bit-width. This paper presents RL-PTQ, a novel post-training quantization (PTQ) framework utilizing reinforcement learning (RL). Our focus is on determining the most effective bitwidth and observer for quantization configurations tailored for mixed precision by grouping layers and addressing the challenges of quantization of hybrid transformers. We achieved the highest quantized accuracy for MobileViTs compared to the previous PTQ methods [5–7]. Furthermore, our quantized model on Processing In Memory (PIM) architecture exhibited an energy efficiency enhancement of 10.1× and 22.6× compared to the baseline model, on the state-of-the-art PIM accelerator [15] and GPU, respectively.

## 中文摘要

现有量化方法在以低位宽压缩卷积与 Transformer 混合模型时会造成显著的精度损失。本文提出 RL-PTQ，一个利用强化学习（RL）的新型训练后量化（PTQ）框架。我们的重点在于：通过分层分组，为混合精度确定最有效的位宽与观测器（observer）作为量化配置，并应对混合 Transformer 的量化挑战。与之前的 PTQ 方法 [5–7] 相比，我们在 MobileViT 上取得了最高的量化精度。此外，我们的量化模型在内存处理（Processing In Memory，PIM）架构上，相较于基线模型，在最先进的 PIM 加速器 [15] 和 GPU 上分别实现了 10.1× 和 22.6× 的能效提升。

## 英文关键词

post-training quantization ; reinforcement learning ; hybrid vision transformers ; mixed precision quantization ; processing in memory

## 中文关键词

训练后量化；强化学习；混合视觉 Transformer；混合精度量化；内存处理

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
