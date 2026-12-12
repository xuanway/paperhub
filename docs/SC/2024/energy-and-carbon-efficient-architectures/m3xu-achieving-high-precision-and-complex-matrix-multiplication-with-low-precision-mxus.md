---
title: "M3XU: Achieving High-Precision and Complex Matrix Multiplication with Low-Precision MXUs"
description: "SC 2024 · Energy and Carbon-Efficient Architectures · M3XU：利用低精度 MXU 实现高精度与复数矩阵乘法"
tags:
  - "SC2024"
  - "Architecture"
  - "Codesign"
  - "Data Movement and Memory"
---

# M3XU: Achieving High-Precision and Complex Matrix Multiplication with Low-Precision MXUs

**中文标题：** M3XU：利用低精度 MXU 实现高精度与复数矩阵乘法

**所属 Session：** [Energy and Carbon-Efficient Architectures](index.md) · [SC 2024](../index.md)

**作者：** Dongho Ha, Yunan Zhang, Chen-Chien Kao, Christopher J. Hughes, Won W. Ro, Hung-Wei Tseng

**来源：** SC 2024，pp. 112–127；[DOI](https://doi.org/10.1109/SC41406.2024.00016)

## 英文摘要

Beyond the high-profile artificial intelligence and machine learning (AI/ML) workloads, the demand for high-performance matrix operations on standard and complex floating-point numbers remains strong but underserved. However, the widely adopted low-precision matrix processing units (MXUs) can only fulfill the need for AI/ML workloads, which are underutilized or idle when running applications outside their target domains. This paper presents M3XU, multi-mode matrix processing units that support IEEE 754 single-precision and complex 32bit floating-point numbers. M3XU does not rely on more precise but costly multipliers. Instead, M3XU proposes a multi-step approach that extends existing MXUs for AI/ML workloads. The resulting M3XU can seamlessly upgrade existing systems without programmers’ efforts and maintain the bandwidth demand of existing memory subsystems. This paper evaluates M3XU with full-system emulation and hardware synthesis. M3XU can achieve a 3.64× speedup for 32-bit matrix multiplications and 3.51× speedup for complex number operations on average compared with conventional vector processing units.

## 中文摘要

在备受关注的人工智能与机器学习（AI/ML）负载之外，对标准浮点数与复数浮点数的高性能矩阵运算需求依然旺盛，却未能得到充分满足。然而，被广泛采用的低精度矩阵处理单元（MXU）只能满足 AI/ML 负载的需求，在运行其目标领域之外的应用时往往利用率不足甚至处于空闲状态。本文提出 M3XU，这是一类多模式矩阵处理单元，可支持 IEEE 754 单精度浮点数与 32 位复数浮点数。M3XU 并不依赖精度更高但代价高昂的乘法器，而是提出一种多步骤方法，对现有的面向 AI/ML 负载的 MXU 进行扩展。由此得到的 M3XU 可以无缝升级现有系统而无需程序员付出额外努力，并保持现有内存子系统的带宽需求。本文通过全系统仿真与硬件综合对 M3XU 进行评估。与传统的向量处理单元相比，M3XU 在 32 位矩阵乘法上平均可实现 3.64× 的加速，在复数运算上平均可实现 3.51× 的加速。

## 中文关键词

低精度矩阵处理单元；多模式 MXU；IEEE 754 单精度；复数矩阵乘法；全系统仿真

[返回 Energy and Carbon-Efficient Architectures](index.md) · [SC 2024 主页](../index.md)
