---
title: "VGA: Hardware Accelerator for Scalable Long Sequence Model Inference"
description: "MICRO 2024 · Session 10B · VGA：面向可扩展长序列模型推理的硬件加速器"
tags:
  - "MICRO2024"
  - "Long Sequence Model"
  - "FFT"
  - "Hardware Accelerator"
---

# VGA: Hardware Accelerator for Scalable Long Sequence Model Inference

**中文标题：** VGA：面向可扩展长序列模型推理的硬件加速器

**所属 Session：** [Session 10B](index.md) · [MICRO 2024](../index.md)

**作者：** Seung Yul Lee, Hyunseung Lee, Jihoon Hong, SangLyul Cho, Jae W. Lee

**来源：** MICRO 2024，pp. 1444–1457；[DOI](https://doi.org/10.1109/MICRO61859.2024.00106)

## 英文摘要

Effectively modeling relationships between distant elements in a long input sequence is an important task that remains challenging to this day. The state-of-the-art models for processing sequential data are self-attention-based transformer models. However, the computational complexity of self-attention is quadratic to the input sequence length, which often becomes the limiting factor in scaling the sequence length. Recently, state space model (SSM)-based global convolution models, which replace attention with convolution, have been found to be effective for modeling long sequences, with a sub-quadratic complexity using Fast Fourier Transform (FFT). However, they show sub-optimal performance on data-parallel accelerators like GPU, due to the regions of extremely low compute utilization with memory bandwidth-bound operations. To address this inefficiency, this paper proposes the Vandermonde matrix Generating Accelerator (VGA), a custom accelerator that performs FFT-based convolution in an area/power-efficient manner. VGA introduces Complex number Compute Units (CCUs) to fully utilize the high on-chip SRAM bandwidth, and parameters are generated on the fly to drastically reduce the required SRAM capacity. VGA achieves 76× (48×) higher area (power) efficiency than NVIDIA A100 GPU when executing the global convolution operator of H3, a state-of-the-art SSM-based model.

## 中文摘要

有效建模长输入序列中相距较远元素之间的关系，是一项至今仍具挑战的重要任务。处理序列数据的最先进模型是基于自注意力的 Transformer 模型。然而，自注意力的计算复杂度与输入序列长度成二次关系，这常常成为扩展序列长度时的限制因素。近期，用卷积替代注意力的基于状态空间模型（SSM）的全局卷积模型被发现对长序列建模有效，其借助快速傅里叶变换（FFT）具有亚二次复杂度。然而，受限于由访存带宽受限运算造成的极低计算利用率区间，这类模型在 GPU 等数据并行加速器上表现欠佳。为解决该低效问题，本文提出范德蒙矩阵生成加速器（Vandermonde matrix Generating Accelerator，VGA）——一种以面积/功耗高效方式执行基于 FFT 卷积的定制加速器。VGA 引入复数计算单元（Complex number Compute Unit，CCU）以充分利用片上 SRAM 的高带宽，并动态生成参数以大幅降低所需 SRAM 容量。在执行最先进的 SSM 模型 H3 的全局卷积算子时，VGA 相比 NVIDIA A100 GPU 取得 76×（面积）与 48×（功耗）的效率提升。

## 英文关键词

long sequence model; state space model; fast Fourier transform; hardware accelerator; energy efficiency

## 中文关键词

长序列模型；状态空间模型；快速傅里叶变换；硬件加速器；能效

[返回 Session 10B](index.md) · [MICRO 2024 主页](../index.md)
