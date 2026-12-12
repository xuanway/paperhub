---
title: "Carat: Unlocking Value-Level Parallelism for Multiplier-Free GEMMs"
description: "ASPLOS 2024 · Session 7A · Carat：为无乘法器 GEMM 释放值级并行性"
tags:
  - "ASPLOS2024"
  - "value-level parallelism"
  - "value reuse"
  - "temporal computing"
---

# Carat: Unlocking Value-Level Parallelism for Multiplier-Free GEMMs

**中文标题：** Carat：为无乘法器 GEMM 释放值级并行性

**所属 Session：** [Session 7A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhewen Pan, Joshua San Miguel, Di Wu

**来源：** ASPLOS 2024 第 2 卷，pp. 167–184；[DOI](https://doi.org/10.1145/3620665.3640364)

## 英文摘要

In recent years, hardware architectures optimized for general matrix multiplication (GEMM) have been well studied to deliver better performance and efficiency for deep neural networks. With trends towards batched, low-precision data, e.g., FP8 format in this work, we observe that there is growing untapped potential for value reuse. We propose a novel computing paradigm, value-level parallelism, whereby unique products are computed only once, and different inputs subscribe to (select) their products via temporal coding. Our architecture, Carat, employs value-level parallelism and transforms multiplication into accumulation, performing GEMMs with eefficient multiplier-free hardware. Experiments show that, on average, Carat improves iso-area throughput and energy efficiency by 1.02× and 1.06× over a systolic array and 3.2× and 4.3× when scaled up to multiple nodes.

## 中文摘要

近年来，面向通用矩阵乘法（GEMM）优化的硬件架构已得到充分研究，为深度神经网络带来了更好的性能与效率。随着批处理、低精度数据（例如本工作中的 FP8 格式）趋势的发展，我们观察到值复用（value reuse）方面存在日益增长且尚未被挖掘的潜力。我们提出一种新的计算范式——值级并行（value-level parallelism），其中唯一的乘积只计算一次，不同输入通过时间编码（temporal coding）订阅（选择）各自的乘积。我们的架构 Carat 采用值级并行，将乘法转化为累加，用高效的无乘法器硬件完成 GEMM。实验表明，平均而言，Carat 相比脉动阵列在等面积下将吞吐量和能效分别提升 1.02× 和 1.06×，当扩展到多个节点时分别提升 3.2× 和 4.3×。

## 英文关键词

value-level parallelism ; value reuse ; temporal computing ; low-precision ; batch processing ; multiplier-free

## 中文关键词

值级并行；值复用；时间计算；低精度；批处理；无乘法器

[返回 Session 7A](index.md) · [ASPLOS 2024 主页](../index.md)