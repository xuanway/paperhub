---
title: "OPAL : Outlier-Preserved Microscaling Quantization Accelerator for Generative Large Language Models"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · OPAL：面向生成式大语言模型的离群值保留微缩放量化加速器"
tags:
  - "DAC2024"
  - "large language models"
  - "activation quantization"
  - "microscaling data format"
---

# OPAL : Outlier-Preserved Microscaling Quantization Accelerator for Generative Large Language Models

**中文标题：** OPAL：面向生成式大语言模型的离群值保留微缩放量化加速器

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Jahyun Koo, Dahoon Park, Sangwoo Jung, Jaeha Kung

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a259；[DOI](https://doi.org/10.1145/3649329.3657323)

## 英文摘要

To overcome the burden on the memory size and bandwidth due to ever-increasing size of large language models (LLMs), aggressive weight quantization has been recently studied, while lacking research on quantizing activations. In this paper, we present a hardware-software co-design method that results in an energy-efficient LLM accelerator, named OPAL, for generation tasks. First of all, a novel activation quantization method that leverages the microscaling data format while preserving several outliers per subtensor block (e.g., four out of 128 elements) is proposed. Second, on top of preserving outliers, mixed precision is utilized that sets 5-bit for inputs to sensitive layers in the decoder block of an LLM, while keeping inputs to less sensitive layers to 3-bit. Finally, we present the OPAL hardware architecture that consists of FP units for handling outliers and vectorized INT multipliers for dominant non-outlier related operations. In addition, OPAL uses log2-based approximation on softmax operations that only requires shift and subtraction to maximize power efficiency. As a result, we are able to improve the energy efficiency by 1.6∼2.2×, and reduce the area by 2.4∼3.1× with negligible accuracy loss, i.e., <1 perplexity increase.

## 中文摘要

为克服大语言模型（LLM）规模不断增长所带来的内存容量与带宽负担，近期已有对激进的权重量化进行研究，但缺乏对激活量化的研究。本文提出一种硬件-软件协同设计方法，得到一款面向生成任务的高能效 LLM 加速器，名为 OPAL。首先，我们提出一种新颖的激活量化方法，它利用微缩放（microscaling）数据格式，同时在每个子张量块中保留若干离群值（例如 128 个元素中的 4 个）。其次，在保留离群值的基础上，采用混合精度：对 LLM 解码器块中敏感层的输入设置为 5-bit，而对较不敏感层的输入保持为 3-bit。最后，我们提出 OPAL 硬件架构，它由处理离群值的 FP 单元和用于主导的非离群值相关运算的向量化 INT 乘法器组成。此外，OPAL 对 softmax 运算采用基于 log2 的近似，仅需移位和减法即可最大化功耗效率。结果，我们能够在精度损失可忽略（即困惑度增加 <1）的情况下，将能效提升 1.6∼2.2×，并将面积减少 2.4∼3.1×。

## 英文关键词

large language models ; activation quantization ; microscaling data format ; outlier preservation ; mixed precision

## 中文关键词

大语言模型；激活量化；微缩放数据格式；离群值保留；混合精度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
