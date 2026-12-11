---
title: "Tender: Accelerating Large Language Models via Tensor Decomposition and Runtime Requantization"
description: "ISCA 2024 · Session 9A · Tender：通过张量分解与运行时重量化加速大语言模型"
tags:
  - "ISCA2024"
  - "Large Language Model"
  - "LLM Acceleration"
---

# Tender: Accelerating Large Language Models via Tensor Decomposition and Runtime Requantization

**中文标题：** Tender：通过张量分解与运行时重量化加速大语言模型

**所属 Session：** [Session 9A](index.md) · [ISCA 2024](../index.md)

**作者：** Jungi Lee, Wonbeom Lee, Jaewoong Sim

**来源：** ISCA 2024，pp. 1048–1062；[DOI](https://doi.org/10.1109/ISCA59077.2024.00080)

## 英文摘要

Large language models (LLMs) demonstrate outstanding performance in various tasks in machine learning and have thus become one of the most important workloads in today's computing landscape. However, deploying LLM inference poses challenges due to the high compute and memory requirements stemming from the enormous model size and the difficulty of running it in the integer pipelines. In this paper, we present Tender, an algorithm-hardware co-design solution that enables efficient deployment of LLM inference at low precision. Based on our analysis of outlier values in LLMs, we propose a decomposed quantization technique in which the scale factors of decomposed matrices are powers of two apart. The proposed scheme allows us to avoid explicit requantization (i.e., dequantization/quantization) when accumulating the partial sums from the decomposed matrices, with a minimal extension to the commodity tensor compute hardware. Our evaluation shows that Tender achieves higher accuracy and inference performance compared to the state-ofthe-art methods while also being significantly less intrusive to the existing accelerators.

## 中文摘要

大语言模型（LLM）在机器学习的各类任务中都展现出卓越的性能，因而已成为当今计算领域中最重要的负载之一。然而，由于模型规模庞大所带来的高昂计算与内存需求，以及在整数流水线（integer pipeline）中运行它的困难，LLM 推理的部署面临挑战。本文提出 Tender，一种算法-硬件协同设计（algorithm-hardware co-design）方案，能够在低精度下高效地部署 LLM 推理。基于我们对 LLM 中离群值（outlier value）的分析，我们提出了一种分解量化（decomposed quantization）技术，其中各分解矩阵的缩放因子之间相差 2 的幂次。该方案使我们能够在累加来自各分解矩阵的部分和时避免显式的重量化（requantization，即反量化/量化），并且只需对商用张量计算硬件做极小的扩展。我们的评估表明，与最先进的方法相比，Tender 取得了更高的精度与推理性能，同时对现有加速器的侵入性显著更低。

## 英文关键词

Large Language Model; LLM Acceleration

## 中文关键词

大语言模型；LLM 加速

[返回 Session 9A](index.md) · [ISCA 2024 主页](../index.md)
