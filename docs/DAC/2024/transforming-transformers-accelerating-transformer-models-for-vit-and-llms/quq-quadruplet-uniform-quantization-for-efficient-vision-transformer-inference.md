---
title: "QUQ: Quadruplet Uniform Quantization for Efficient Vision Transformer Inference"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · QUQ：面向高效视觉 Transformer 推理的四元均匀量化"
tags:
  - "DAC2024"
  - "vision transformer"
  - "uniform quantization"
  - "low-bit quantization"
---

# QUQ: Quadruplet Uniform Quantization for Efficient Vision Transformer Inference

**中文标题：** QUQ：面向高效视觉 Transformer 推理的四元均匀量化

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Xinkuang Geng, Siting Liu, Leibo Liu, Jie Han, Honglan Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a272；[DOI](https://doi.org/10.1145/3649329.3656516)

## 英文摘要

While exhibiting superior performance in many tasks, vision transformers (ViTs) face challenges in quantization. Some existing low-bit-width quantization techniques cannot effectively cover the whole inference process of ViTs, leading to an additional memory overhead (22.3%- 172.6%) compared with corresponding fully quantized models. To address this issue, we propose quadruplet uniform quantization (QUQ) to deal with data of various distributions in ViT. QUQ divides the entire data range into at most four subranges that are uniformly quantized with different scale factors. To determine the partition scheme and quantization parameters, an efficient relaxation algorithm is proposed accordingly. Moreover, dedicated encoding and decoding strategies are devised to facilitate the design of an efficient accelerator. Experimental results show that QUQ surpasses state-of-the-art quantization techniques; it is the first viable scheme that can fully quantize ViTs to 6-bit with acceptable accuracy. Compared with conventional uniform quantization, QUQ leads to not only a higher accuracy but also an accelerator with lower area and power.

## 中文摘要

视觉 Transformer（ViT）虽在许多任务中表现出优越性能，但在量化方面面临挑战。一些现有的低位宽量化技术无法有效覆盖 ViT 的整个推理过程，导致与相应的全量化模型相比产生额外的内存开销（22.3%–172.6%）。为解决这一问题，我们提出四元均匀量化（quadruplet uniform quantization，QUQ），以处理 ViT 中各种分布的数据。QUQ 将整个数据范围划分为至多四个子区间，并用不同的缩放因子对其进行均匀量化。为确定划分方案与量化参数，相应地提出了一种高效的松弛算法。此外，我们设计了专门的编码与解码策略，以便于高效加速器的设计。实验结果表明，QUQ 超越了最先进的量化技术；它是首个能够以可接受的精度将 ViT 完全量化到 6-bit 的可行方案。与传统均匀量化相比，QUQ 不仅带来更高的精度，还带来面积和功耗更低的加速器。

## 英文关键词

vision transformer ; uniform quantization ; low-bit quantization ; relaxation algorithm ; accelerator design

## 中文关键词

视觉 Transformer；均匀量化；低位量化；松弛算法；加速器设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
