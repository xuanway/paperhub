---
title: "Genetic Quantization-Aware Approximation for Non-Linear Operations in Transformers"
description: "DAC 2024 · The Next Step to Efficient AI: Number Formats, Quantization and Beyond · 面向 Transformer 中非线性运算的遗传量化感知近似"
tags:
  - "DAC2024"
  - "Non-linear function"
  - "quantization-aware training"
  - "integer-only arithmetic"
---

# Genetic Quantization-Aware Approximation for Non-Linear Operations in Transformers

**中文标题：** 面向 Transformer 中非线性运算的遗传量化感知近似

**所属 Session：** [The Next Step to Efficient AI: Number Formats, Quantization and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Pingcheng Dong, Yonghao Tan, Dong Zhang, Tianwei Ni, Xuejiao Liu, Yu Liu, Peng Luo, Luhong Liang, Shih-Yang Liu, Xijie Huang, Huaiyu Zhu, Yun Pan, Fengwei An, Kwang-Ting Cheng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a220；[DOI](https://doi.org/10.1145/3649329.3657314)

## 英文摘要

Non-linear functions are prevalent in Transformers and their lightweight variants, incurring substantial and frequently underestimated hardware costs. Previous state-of-the-art works optimize these operations by piece-wise linear approximation and store the parameters in look-up tables (LUT), but most of them require unfriendly high-precision arithmetics such as FP/INT 32 and lack consideration of integer-only INT quantization. This paper proposed a genetic LUT-Approximation algorithm namely GQA-LUT that can automatically determine the parameters with quantization awareness. The results demonstrate that GQA-LUT achieves negligible degradation on the challenging semantic segmentation task for both vanilla and linear Transformer models. Besides, proposed GQA-LUT enables the employment of INT8-based LUT-Approximation that achieves an area savings of 81.3~81.7% and a power reduction of 79.3~80.2% compared to the high-precision FP/INT 32 alternatives. Code is available at https://github.com/PingchengDong/GQA-LUT.

## 中文摘要

非线性函数在 Transformer 及其轻量变体中广泛存在，会带来可观且常被低估的硬件开销。此前最先进的工作通过分段线性近似来优化这些运算，并将参数存储在查找表（LUT）中，但其中大多数需要 FP/INT 32 等不友好的高精度算术，且缺乏对纯整数 INT 量化的考虑。本文提出一种遗传 LUT 近似算法，名为 GQA-LUT，它能够在感知量化的前提下自动确定参数。结果表明，GQA-LUT 在具有挑战性的语义分割任务上，对原始 Transformer 与线性 Transformer 模型均实现了可忽略的性能下降。此外，所提出的 GQA-LUT 使得基于 INT8 的 LUT 近似得以采用，与高精度 FP/INT 32 的替代方案相比，实现了 81.3~81.7% 的面积节省和 79.3~80.2% 的功耗降低。代码见 https://github.com/PingchengDong/GQA-LUT。

## 英文关键词

Non-linear function ; quantization-aware training ; integer-only arithmetic ; Transformer ; look-up table

## 中文关键词

非线性函数；量化感知训练；纯整数算术；Transformer；查找表

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
