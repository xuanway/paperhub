---
title: "Long Exposure: Accelerating Parameter-Efficient Fine-Tuning for LLMs under Shadowy Sparsity"
description: "SC 2024 · Sparsity and Quantization in ML · Long Exposure：加速 Shadowy Sparsity 下 LLM 的参数高效微调"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Heterogeneous Computing"
---

# Long Exposure: Accelerating Parameter-Efficient Fine-Tuning for LLMs under Shadowy Sparsity

**中文标题：** Long Exposure：加速 Shadowy Sparsity 下 LLM 的参数高效微调

**所属 Session：** [Sparsity and Quantization in ML](index.md) · [SC 2024](../index.md)

**作者：** Tuowei Wang, Kun Li, Zixu Hao, Donglin Bai, Ju Ren, Yaoxue Zhang, Ting Cao, Mao Yang

**来源：** SC 2024，pp. 1176–1193；[DOI](https://doi.org/10.1109/SC41406.2024.00081)

## 英文摘要

The adaptation of pre-trained large language models (LLMs) to diverse downstream tasks via fine-tuning is critical for numerous applications. However, the inefficiency of parameter-efficient fine-tuning (PEFT) techniques presents significant challenges in terms of time investments and operational costs. In this paper, we first introduce a nuanced form of sparsity, termed Shadowy Sparsity, which is distinctive in fine-tuning and has not been adequately addressed for acceleration. Under Shadowy Sparsity, we propose LONG EXPOSURE1, an efficient system to accelerate PEFT for LLMs. LONG EXPOSURE comprises three key components: Shadowy-sparsity Exposer employs a prolonged sensing range to capture more sparsity details under shadowy sparsity; Sequence-oriented Predictor provides efficient yet accurate predictions to handle large sequence inputs and constantly-evolving parameters; and Dynamic-aware Operator facilitates more structured computational patterns and coalesced memory accesses, addressing dynamic sparse operations. Extensive evaluations show that LONG EXPOSURE outperforms state-of-the-arts with up to a 2.49× speedup in end-to-end fine-tuning, offering promising advancements in accelerating PEFT for LLMs.

## 中文摘要

通过微调将预训练大语言模型（LLM）适配到多样化的下游任务，对众多应用至关重要。然而，参数高效微调（PEFT）技术的低效在时间投入和运营成本方面带来了重大挑战。在本文中，我们首先引入一种细微的稀疏形式，称为 Shadowy Sparsity（阴影稀疏性），它在微调中具有独特性，且尚未在加速方面得到充分处理。针对 Shadowy Sparsity，我们提出 LONG EXPOSURE，一个用于加速 LLM 中 PEFT 的高效系统。LONG EXPOSURE 包含三个关键组件：Shadowy-sparsity Exposer 采用延长的感知范围，以在阴影稀疏性下捕获更多稀疏细节；Sequence-oriented Predictor 提供高效而准确的预测，以处理长序列输入和不断演化的参数；Dynamic-aware Operator 支持更结构化的计算模式和合并的内存访问，以应对动态稀疏操作。大量评测表明，LONG EXPOSURE 优于最先进方法，在端到端微调中最高取得 2.49× 的加速，为加速 LLM 的 PEFT 提供了有前景的进展。

## 英文关键词

Large Language Model, Fine-tuning, Sparsity

## 中文关键词

大语言模型；微调；稀疏性

[返回 Sparsity and Quantization in ML](index.md) · [SC 2024 主页](../index.md)
