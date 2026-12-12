---
title: "EDGE-LLM: Enabling Efficient Large Language Model Adaptation on Edge Devices via Layerwise Unified Compression and Adaptive Layer Tuning & Voting"
description: "DAC 2024 · The Next Step to Efficient AI: Number Formats, Quantization and Beyond · EDGE-LLM：通过逐层统一压缩与自适应层调优及投票实现边缘设备上高效的大语言模型适配"
tags:
  - "DAC2024"
  - "LLM adaptation"
  - "layer-wise unified compression"
  - "adaptive layer tuning and voting"
---

# EDGE-LLM: Enabling Efficient Large Language Model Adaptation on Edge Devices via Layerwise Unified Compression and Adaptive Layer Tuning & Voting

**中文标题：** EDGE-LLM：通过逐层统一压缩与自适应层调优及投票实现边缘设备上高效的大语言模型适配

**所属 Session：** [The Next Step to Efficient AI: Number Formats, Quantization and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Zhongzhi Yu, Zheng Wang, Yuhan Li, Haoran You, Ruijie Gao, Xiaoya Zhou, Sreenidhi Reedy Bommu, Yang (Katie) Zhao, Yingyan (Celine) Lin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a327；[DOI](https://doi.org/10.1145/3649329.3658473)

## 英文摘要

Efficient adaption of large language models (LLMs) on edge devices is essential for applications requiring continuous and privacy-preserving adaptation and inference. However, existing tuning techniques fall short because of the high computation and memory overhead. To this end, we introduce a computation- and memory-efficient LLM tuning framework, called Edge-LLM, to facilitate affordable and effective LLM adaptation on edge devices. Specifically, EdgeLLM features three core components: (1) a layer-wise unified compression (LUC) technique to reduce the computation overhead by generating layer-wise pruning sparsity and quantization bit-width policies, (2) an adaptive layer tuning and voting scheme to reduce the memory overhead by reducing the backpropagation depth, and (3) a complementary hardware scheduling strategy to handle the irregular computation patterns introduced by LUC and adaptive layer tuning, thereby achieving improved real hardware efficiency. Extensive experiments demonstrate that Edge-LLM achieves on-device adaptation with comparable task accuracy as vanilla tuning methods with a 2.92× speed up and a 4× reduction in memory overhead. Our code is available at https://github.com/GATECH-EIC/Edge-LLM

## 中文摘要

大语言模型（LLM）在边缘设备上的高效适配，对于需要持续且隐私保护的适配与推理的应用至关重要。然而，现有的调优技术因计算与内存开销过高而难以胜任。为此，我们引入一个计算与内存高效的 LLM 调优框架，称为 Edge-LLM，以促进边缘设备上经济且有效的 LLM 适配。具体而言，Edge-LLM 具有三个核心组件：(1) 逐层统一压缩（layer-wise unified compression，LUC）技术，通过生成逐层的剪枝稀疏度与量化位宽策略来降低计算开销；(2) 自适应层调优与投票方案，通过减小反向传播深度来降低内存开销；(3) 一种互补的硬件调度策略，用于处理由 LUC 与自适应层调优引入的不规则计算模式，从而实现更高的真实硬件效率。大量实验表明，Edge-LLM 在设备端实现了与原始调优方法相当的任务准确率，同时带来 2.92× 的加速和 4× 的内存开销降低。我们的代码见 https://github.com/GATECH-EIC/Edge-LLM

## 英文关键词

LLM adaptation ; layer-wise unified compression ; adaptive layer tuning and voting ; hardware scheduling ; edge devices

## 中文关键词

LLM 适配；逐层统一压缩；自适应层调优与投票；硬件调度；边缘设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
