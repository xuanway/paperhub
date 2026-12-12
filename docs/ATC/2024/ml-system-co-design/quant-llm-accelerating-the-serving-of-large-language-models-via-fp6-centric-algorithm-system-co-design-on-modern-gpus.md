---
title: "Quant-LLM: Accelerating the Serving of Large Language Models via FP6-Centric Algorithm-System Co-Design on Modern GPUs"
description: "ATC 2024 · ML-System Co-Design · Quant-LLM：在现代 GPU 上通过以 FP6 为中心的算法-系统协同设计加速大语言模型服务"
tags:
  - "ATC2024"
  - "FP6 quantization"
  - "large language models"
  - "Tensor Core"
---

# Quant-LLM: Accelerating the Serving of Large Language Models via FP6-Centric Algorithm-System Co-Design on Modern GPUs

**中文标题：** Quant-LLM：在现代 GPU 上通过以 FP6 为中心的算法-系统协同设计加速大语言模型服务

**所属 Session：** [ML-System Co-Design](index.md) · [ATC 2024](../index.md)

**作者：** Haojun Xia, Zhen Zheng, Xiaoxia Wu, Shiyang Chen, Zhewei Yao, Stephen Youn, Arash Bakhtiari, Michael Wyatt, Donglin Zhuang, Zhongzhu Zhou, Olatunji Ruwase, Yuxiong He, Shuaiwen Leon Song

**来源：** ATC 2024，pp. 699–714；[官方页面](https://www.usenix.org/conference/atc24/presentation/xia)

## 英文摘要

Six-bit quantization (FP6) can effectively reduce the size of large language models (LLMs) and preserve the model quality consistently across varied applications. However, existing systems do not provide Tensor Core support for FP6 quantization and struggle to achieve practical performance improvements during LLM inference. It is challenging to support FP6 quantization on GPUs due to (1) unfriendly memory access of model weights with non-power-of-two bit-width and (2) high runtime overhead of weight de-quantization. To address these problems, we propose TC-FPx, the first full-stack GPU kernel design scheme with unified Tensor Core support of 6-bit and arbitrary bit-width quantization (5-bit, etc.). We integrate TC-FPx kernel into an existing inference system, providing new end-to-end support (called Quant-LLM) for quantized LLM inference, where better trade-offs between inference cost and model quality are achieved with 6-bit quantization. Experiments show that Quant-LLM enables the inference of LLaMA-70b using only a single GPU, achieving 1.69×-2.65× higher normalized inference throughput than the FP16 baseline. The source code is publicly available at https://github.com/usyd-fsalab/fp6_llm.

## 中文摘要

六比特量化（FP6）能有效减小大语言模型（LLM）的体积，并在各类应用中持续保持模型质量。然而，现有系统并未为 FP6 量化提供 Tensor Core 支持，难以在 LLM 推理中获得实际性能提升。在 GPU 上支持 FP6 量化颇具挑战，原因在于 (1) 非 2 的幂位宽的模型权重其内存访问不友好，(2) 权重量化反量化（de-quantization）的运行时开销很高。为解决这些问题，我们提出 TC-FPx，首个为 6 比特及任意位宽量化（如 5 比特）提供统一 Tensor Core 支持的全栈 GPU 内核设计方案。我们把这个 TC-FPx 内核集成到一个现有推理系统中，为量化 LLM 推理提供新的端到端支持（称为 Quant-LLM），借助 6 比特量化在推理成本与模型质量之间取得更好的权衡。实验表明，Quant-LLM 使 LLaMA-70b 仅用单个 GPU 即可推理，归一化推理吞吐量比 FP16 基线高 1.69×–2.65×。源代码公开于 https://github.com/usyd-fsalab/fp6_llm 。

## 英文关键词

FP6 quantization ; large language models ; Tensor Core ; de-quantization ; LLM serving

## 中文关键词

FP6 量化；大语言模型；Tensor Core；反量化；LLM 服务

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
