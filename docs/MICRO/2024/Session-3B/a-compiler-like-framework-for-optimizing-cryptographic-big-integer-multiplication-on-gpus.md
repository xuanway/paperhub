---
title: "A Compiler-Like Framework for Optimizing Cryptographic Big Integer Multiplication on GPUs"
description: "MICRO 2024 · Session 3B · IMCompiler：面向 GPU 大整数乘法的类编译器优化框架"
tags:
  - "MICRO2024"
  - "Big Integer"
  - "GPU"
  - "Cryptography"
---

# A Compiler-Like Framework for Optimizing Cryptographic Big Integer Multiplication on GPUs

**中文标题：** IMCompiler：面向 GPU 大整数乘法的类编译器优化框架

**所属 Session：** [Session 3B](index.md) · [MICRO 2024](../index.md)

**作者：** Zhuoran Ji, Jianyu Zhao, Zhaorui Zhang, Jiming Xu, Shoumeng Yan, Lei Ju

**来源：** MICRO 2024，pp. 380–392；[DOI](https://doi.org/10.1109/MICRO61859.2024.00036)

## 英文摘要

With the growth of digital data and rising security concerns, techniques for privacy-preserving computation have become increasingly essential. Big integer multiplication, pivotal for these applications, is compute-intensive but poses challenges for GPU acceleration due to its complexity and the need for application-specific tailored implementations. This paper presents IMCompiler, a compiler-like framework that automatically generates optimized GPU kernels for integer multiplications used in cryptosystems. It features a frontend-IR-backend structure, where the Intermediate Representation (IR) employs a segmented integer multiplication algorithm to decouple architecture-specific optimizations from high-level parameters. The frontend can then easily translate integer multiplication with various high-level parameters into the IR, while the backend focuses on fine-tuning a single GPU kernel for each device, enabling automatic code generation. Moreover, we introduce a computation diagram to facilitate the analysis of parallelization strategies, inspiring many optimizations, including two-dimensional parallelization, tailored caching strategy, index transposing, and lazy carrying. Experiments show that IMCompiler achieves a 4.47× speedup compared to the widely used baseline and 1.42× over Nvidia's official library. The speedup will be even higher for larger integers and higher-capacity GPUs.

## 中文摘要

随着数字数据增长与安全顾虑上升，隐私保护计算技术愈发重要。大整数乘法是这些应用的关键环节，属于计算密集型操作，但由于其复杂性以及对应用特定定制实现的需求，在 GPU 加速上面临挑战。本文提出 IMCompiler，一个类编译器的框架，能够自动为密码系统中使用的整数乘法生成优化的 GPU 内核。它采用前端—中间表示—后端结构，其中中间表示（IR）采用分段整数乘法算法，将架构相关的优化与高层参数解耦。前端因而可以轻松地把具有各种高层参数的整数乘法翻译为 IR，而后端则专注于为每类设备精细调优单一 GPU 内核，从而实现自动代码生成。此外，我们引入计算图以便于分析并行化策略，并由此衍生出多项优化，包括二维并行化、定制缓存策略、索引转置与惰性进位。实验表明，IMCompiler 相比广泛使用的基线取得 4.47× 加速，相比 NVIDIA 官方库取得 1.42× 加速。对于更大的整数与更高算力的 GPU，加速将更为显著。

## 英文关键词

big integer; GPU; cryptography; compiler

## 中文关键词

大整数；GPU；密码学；编译器

[返回 Session 3B](index.md) · [MICRO 2024 主页](../index.md)
