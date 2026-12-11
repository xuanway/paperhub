---
title: "COMPASS: SRAM-Based Computing-in-Memory SNN Accelerator with Adaptive Spike Speculation"
description: "MICRO 2024 · Session 7C · COMPASS：具备自适应脉冲推测的 SRAM 存内计算 SNN 加速器"
tags:
  - "MICRO2024"
  - "SNN"
  - "Computing-in-Memory"
  - "Sparsity"
---

# COMPASS: SRAM-Based Computing-in-Memory SNN Accelerator with Adaptive Spike Speculation

**中文标题：** COMPASS：具备自适应脉冲推测的 SRAM 存内计算 SNN 加速器

**所属 Session：** [Session 7C](index.md) · [MICRO 2024](../index.md)

**作者：** Zongwu Wang, Fangxin Liu, Ning Yang, Shiyuan Huang, Haomin Li, Li Jiang

**来源：** MICRO 2024，pp. 1090–1106；[DOI](https://doi.org/10.1109/MICRO61859.2024.00083)

## 英文摘要

Brain-inspired spiking neural networks (SNNs) are considered energy-efficient alternatives to conventional deep neural networks (DNNs). By adopting event-driven information processing, SNNs can significantly reduce the computational demands associated with DNNs, while still achieving comparable performance. However, current SNNs primarily prioritize high accuracy by constructing complex neuron models that generate sparse spikes. Unfortunately, this approach results in low energy efficiency and high latency, posing a significant challenge for deploying SNNs at the edge. Furthermore, the dominant computation in SNNs, which involves spike-wise Accumulate-Compare operations, is well-suited for Computing-in-Memory (CIM) architectures. However, exploiting high parallel processing and spike sparsity in CIM-based SNN accelerators is challenging due to the irregularity and time dependency of spikes. To address these limitations, the paper proposes COMPASS, a SRAM-based CIM architecture for efficient SNNs. We first introduce an efficient method to exploit irregular sparsity for both input spikes (explicit) and output spikes (implicit). This is achieved through a speculation mechanism that exploit dynamic spike patterns, enabling lean hardware for sparsity utilization. Additionally, the CIM architecture is carefully modified to facilitate dynamic spike pattern generation and exploitation with minimal overhead. Moreover, we design an adaptive dataflow with temporal spike representation tailored for input/output spikes, reducing memory footprint and enabling parallel execution. Comprehensive evaluation results demonstrate that COMPASS can achieve 26.7x end-to-end speedup over recent SNN accelerators hardware implementation with up to 386.7x less energy per inference.

## 中文摘要

受大脑启发的脉冲神经网络（SNN）被视为传统深度神经网络（DNN）的能效替代方案。通过采用事件驱动的信息处理方式，SNN 能显著降低 DNN 所伴随的计算需求，同时仍取得相当的性能。然而，当前 SNN 主要通过构造产生稀疏脉冲的复杂神经元模型来优先保证高精度；遗憾的是，这种做法导致能效低、时延高，给在边缘侧部署 SNN 带来重大挑战。此外，SNN 中的主导计算——即按脉冲进行的累加—比较运算——非常适合存内计算（CIM）架构。然而，由于脉冲的不规则性与时间依赖性，在基于 CIM 的 SNN 加速器中充分利用高并行处理能力与脉冲稀疏性颇具挑战。为应对这些局限，本文提出 COMPASS——一种面向高效 SNN 的基于 SRAM 的 CIM 架构。我们首先提出一种高效方法，用于同时利用输入脉冲（显式）与输出脉冲（隐式）的不规则稀疏性。这通过一种利用动态脉冲模式的推测机制实现，使稀疏性利用所需的硬件更为精简。此外，我们对 CIM 架构做了细致改造，以最小开销支持动态脉冲模式的生成与利用。我们还设计了一种自适应数据流，配合面向输入/输出脉冲的时间脉冲表示（temporal spike representation），降低内存占用并支持并行执行。综合评估结果表明，COMPASS 相比近期 SNN 加速器的硬件实现可取得 26.7× 的端到端加速，且每次推理能耗最高降低 386.7×。

## 英文关键词

SNN; SRAM; CIM; Sparse; Speculation

## 中文关键词

脉冲神经网络；静态随机存取存储器；存内计算；稀疏；推测

[返回 Session 7C](index.md) · [MICRO 2024 主页](../index.md)
