---
title: "FloatAP: Supporting High-Performance Floating-Point Arithmetic in Associative Processors"
description: "MICRO 2024 · Session 4C · FloatAP：在关联处理器中支持高性能浮点运算"
tags:
  - "MICRO2024"
  - "Floating-Point"
  - "Processing-in-Memory"
  - "Associative Processor"
---

# FloatAP: Supporting High-Performance Floating-Point Arithmetic in Associative Processors

**中文标题：** FloatAP：在关联处理器中支持高性能浮点运算

**所属 Session：** [Session 4C](index.md) · [MICRO 2024](../index.md)

**作者：** Kailin Yang, José F. Martínez

**来源：** MICRO 2024，pp. 657–670；[DOI](https://doi.org/10.1109/MICRO61859.2024.00055)

## 英文摘要

Associative Processors (AP) enable in-situ, data-parallel computation in content-addressable memories (CAM). In particular, arithmetic operations are accomplished via bit-serial sequences of bulk search and update primitives. The data-parallel nature of AP-based computation, whereby thousands of operations can take place concurrently, more than makes up for the slowness of its bit-serial arithmetic; as a result, APs can deliver very high performance. Indeed, recent AP proposals have shown promising results across various application domains, primarily for integer codes. However, floating-point (FP) support is crucial for many critical AI/ML and scientific workloads. This paper introduces FloatAP, the first highly programmable AP architecture tailored for high-performance FP arithmetic. We show that the straightforward application of AP-based bit-serial arithmetic to FP leads to insufficient computational throughput. With FloatAP, we propose a bit- and component-parallel vector mantissa alignment method that significantly improves the throughput of vector FP addition and reduction. We also repurpose the existing adder trees in modern APs to efficiently implement multiplication and dot product operations, markedly outperforming AP's traditional bit-serial multiplication. FloatAP is flexible enough to accommodate different FP formats while maintaining high utilization and integer compatibility. It is programmable using RISC-V 'V' vector extension and easily accommodates domain-specific languages and ML frameworks. We evaluate FloatAP using contemporary ML workloads, including CNN-, RNN-, and LLM-based parallel codes. The results show that, on average, FloatAP achieves 2.7× higher inference throughput compared to an area-equivalent NVIDIA A100 Tensor Core GPU for single-precision FP (1.5× for bfloat16) and 2.4× higher energy efficiency (1.6× for bfloat16).

## 中文摘要

关联处理器（Associative Processor，AP）可在内容可寻址存储器（CAM）中实现原位、数据并行的计算。具体而言，算术运算通过批量搜索与更新原语的比特串行序列完成。AP 计算的数据并行特性——成千上万次运算可同时进行——足以弥补其比特串行算术的缓慢；因此 AP 能够提供极高的性能。事实上，近期提出的 AP 已在多个应用领域展现出可观成果，主要面向整数代码。然而，浮点（FP）支持对众多关键 AI/ML 与科学工作负载至关重要。本文提出 FloatAP——首个专为高性能浮点算术量身定制的高度可编程 AP 架构。我们表明，将 AP 的比特串行算术直接用于浮点会导致计算吞吐不足。在 FloatAP 中，我们提出一种按位、按分量并行的向量尾数对齐方法，显著提升向量浮点加法与归约的吞吐。我们还改造现代 AP 中既有的加法树，以高效实现乘法与点积运算，显著优于 AP 传统的比特串行乘法。FloatAP 具备足够灵活性，可适配不同浮点格式，同时保持高利用率与整数兼容性。它可借助 RISC-V「V」向量扩展进行编程，并易于适配领域专用语言与机器学习框架。我们使用当代 ML 工作负载（包括基于 CNN、RNN 与 LLM 的并行代码）评估 FloatAP。结果表明，在单精度浮点下，FloatAP 的推理吞吐相比面积相当的 NVIDIA A100 Tensor Core GPU 平均高 2.7×（bfloat16 下为 1.5×），能效高 2.4×（bfloat16 下为 1.6×）。

## 英文关键词

floating-point; processing-in-memory; associative processor; content-addressable memory

## 中文关键词

浮点；存内处理；关联处理器；内容可寻址存储器

[返回 Session 4C](index.md) · [MICRO 2024 主页](../index.md)
