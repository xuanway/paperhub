---
title: "APTQ: Attention-aware Post-Training Mixed-Precision Quantization for Large Language Models"
description: "DAC 2024 · The Next Step to Efficient AI: Number Formats, Quantization and Beyond · APTQ：面向大语言模型的注意力感知训练后混合精度量化"
tags:
  - "DAC2024"
  - "Large Language Models"
  - "quantization"
  - "mixed-precision quantization"
---

# APTQ: Attention-aware Post-Training Mixed-Precision Quantization for Large Language Models

**中文标题：** APTQ：面向大语言模型的注意力感知训练后混合精度量化

**所属 Session：** [The Next Step to Efficient AI: Number Formats, Quantization and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Ziyi Guan, Hantao Huang, Yupeng Su, Hong Huang, Ngai Wong, Hao Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a107；[DOI](https://doi.org/10.1145/3649329.3658498)

## 英文摘要

Large Language Models (LLMs) have greatly advanced the natural language processing paradigm. However, the high computational load and huge model sizes pose a grand challenge for deployment on edge devices. To this end, we propose APTQ (Attention-aware Post-Training Mixed-Precision Quantization) for LLMs, which considers not only the second-order information of each layer's weights, but also, for the first time, the nonlinear effect of attention outputs on the entire model. We leverage the Hessian trace as a sensitivity metric for mixed-precision quantization, ensuring an informed precision reduction that retains model performance. Experiments show APTQ surpasses previous quantization methods, achieving an average of 4 bit width a 5.22 perplexity nearly equivalent to full precision in the C4 dataset. In addition, APTQ attains state-of-theart zero-shot accuracy of 68.24% and 70.48% at an average bitwidth of 3.8 in LLaMa-7B and LLaMa-13B, respectively, demonstrating its effectiveness to produce high-quality quantized LLMs.

## 中文摘要

大语言模型（LLM）极大地推进了自然语言处理的范式。然而，高昂的计算负载和巨大的模型规模给边缘设备上的部署带来了巨大挑战。为此，我们为 LLM 提出 APTQ（注意力感知训练后混合精度量化），它不仅考虑每层权重的二阶信息，而且首次考虑注意力输出对整个模型的非线性影响。我们利用 Hessian 迹作为混合精度量化的敏感度度量，确保在保留模型性能的前提下进行有依据的精度削减。实验表明，APTQ 超越了之前的量化方法，在 C4 数据集上以平均 4 bit 位宽实现了 5.22 的困惑度，几乎等同于全精度。此外，APTQ 在 LLaMa-7B 和 LLaMa-13B 上以平均 3.8 的位宽分别取得了 68.24% 和 70.48% 的最先进零样本准确率，证明了其生成高质量量化 LLM 的有效性。

## 英文关键词

Large Language Models ; quantization ; mixed-precision quantization ; attention-based quantization ; Hessian matrix sensitivity

## 中文关键词

大语言模型；量化；混合精度量化；基于注意力的量化；Hessian 矩阵敏感度

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
