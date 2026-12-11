---
title: "Bridging the Gap Between LLMs and LNS with Dynamic Data Format and Architecture Codesign"
description: "MICRO 2024 · Session 11B · 以动态数据格式与架构协同设计弥合 LLM 与 LNS 之间的鸿沟"
tags:
  - "MICRO2024"
  - "Large Language Models"
  - "Logarithmic Number System"
  - "Quantization"
---

# Bridging the Gap Between LLMs and LNS with Dynamic Data Format and Architecture Codesign

**中文标题：** 以动态数据格式与架构协同设计弥合 LLM 与 LNS 之间的鸿沟

**所属 Session：** [Session 11B](index.md) · [MICRO 2024](../index.md)

**作者：** Pouya Haghi, Chunshu Wu, Zahra Azad, Yanfei Li, Andrew Gui, Yuchen Hao, Ang Li, Tony (Tong) Geng

**来源：** MICRO 2024，pp. 1617–1631；[DOI](https://doi.org/10.1109/MICRO61859.2024.00118)

## 英文摘要

Deep Neural Networks (DNNs) have achieved tremendous success in the past few years. However, their training and inference demand exceptional computational and memory resources. Quantization has been shown as an effective approach to mitigate the cost, with the mainstream data types reduced from FP32 to FP16/BF16 and recently FP4 in the latest NVIDIA B100 GPUs. With increasingly aggressive quantization, however, the conventional floating-point formats suffer from limited precision in representing numbers around zero. Recently, NVIDIA demonstrated the potential of using a Logarithmic Number System (LNS) for the next generation of tensor cores. While LNS mitigates the hurdles in representing small numbers, in this work we observed a mismatch between LNS and the emerging Large Language Models (LLM), where LLM exhibits significant outliers when directly adopting the LNS format. In this paper, we present a data-format/architecture codesign to bridge this gap. On the format side, we propose a dynamic LNS format to flexibly represent outliers at a higher precision, by exploiting asymmetry in the LNS representation and identifying outliers through a per-block basis. On the architecture side, for demonstration, we realize the dynamic LNS format in a systolic array, which can handle the irregularity of the outliers at runtime. We implement our approach on an Alveo U280 FPGA as a prototype. Experimental results show that our design can effectively handle the outliers and resolve the mismatch between LNS and LLM, contributing to an accuracy improvement of 15.4% and 16% over the floating-point and the original LNS baselines, with up to 15.3% over the state-of-the-art quantization methods using four LLM models. Our observation and design lay a solid foundation for the large-scale adoption of the LNS format in the next-generation deep learning hardware.

## 中文摘要

深度神经网络（DNN）在过去数年间取得了巨大成功，然而其训练与推理对计算与内存资源的需求极高。量化已被证明是降低这类开销的有效手段，主流数据类型从 FP32 降至 FP16/BF16，最近在最新的 NVIDIA B100 GPU 中进一步降至 FP4。然而，随着量化日益激进，传统浮点格式在表示零附近数值时的精度受限。近期 NVIDIA 展示了在对下一代张量核采用对数数制（Logarithmic Number System，LNS）方面的潜力。尽管 LNS 缓解了小数值表示的困难，但本工作观察到 LNS 与新兴大语言模型（LLM）之间存在不匹配：直接采用 LNS 格式时，LLM 会表现出显著的离群值。本文提出一种数据格式与架构的协同设计以弥合该鸿沟。在格式一侧，我们提出动态 LNS 格式，通过利用 LNS 表示的非对称性并以逐块（per-block）方式识别离群值，灵活地以更高精度表示离群值。在架构一侧，作为演示，我们在脉动阵列中实现该动态 LNS 格式，从而可在运行时处理离群值的不规则性。我们在 Alveo U280 FPGA 上实现了原型。实验结果表明，我们的设计能够有效处理离群值并化解 LNS 与 LLM 之间的不匹配，相比浮点基线与原始 LNS 基线分别带来 15.4% 与 16% 的精度提升，并在四个 LLM 模型上相比最先进的量化方法最高提升 15.3%。我们的观察与设计为在下一代深度学习硬件中大规模采用 LNS 格式奠定了坚实基础。
## 英文关键词

Large Language Models; Logarithmic Number System; Quantization; Machine Learning Accelerator

## 中文关键词

大语言模型；对数数制；量化；机器学习加速器

[返回 Session 11B](index.md) · [MICRO 2024 主页](../index.md)
