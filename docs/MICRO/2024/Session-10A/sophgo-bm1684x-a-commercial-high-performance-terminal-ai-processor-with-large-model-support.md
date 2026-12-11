---
title: "SOPHGO BM1684X: A Commercial High Performance Terminal AI Processor with Large Model Support"
description: "MICRO 2024 · Session 10A · SOPHGO BM1684X：支持大模型的商用高性能终端 AI 处理器"
tags:
  - "MICRO2024"
  - "AI Processor"
  - "TPU"
  - "Instruction Set"
---

# SOPHGO BM1684X: A Commercial High Performance Terminal AI Processor with Large Model Support

**中文标题：** SOPHGO BM1684X：支持大模型的商用高性能终端 AI 处理器

**所属 Session：** [Session 10A](index.md) · [MICRO 2024](../index.md)

**作者：** Peng Gao, Yang Liu, Jun Wang, Wanlin Cai, Guangchong Shen, Zonghui Hong, Jiali Qu, Ning Wang

**来源：** MICRO 2024，pp. 1413–1428；[DOI](https://doi.org/10.1109/MICRO61859.2024.00104)

## 英文摘要

This paper presents BM1684X, a cutting-edge AI processor from SOPHGO designed to meet the demanding requirements of broad AI applications. Firstly, we employ SIMD architecture with very large data width to reduce the area ratio of the instruction unit and greatly improves the computing power density. Secondly, the customization of special acceleration instructions within the EU enables the dynamic pipeline execution, leading to a reduction in the total number of instructions and execution time. This customization enhances the performance of TPU in processing RQ and DQ operations, crucial for AI computations. Thirdly, the CUBE array within the TPU implements the multiplication and addition operations of 64 pairs of INT8 operands in the channel dimension of the feature map. By utilizing an addition tree instead of a conventional adder, the implementation significantly reduces both area and power consumption, optimizing the efficiency of TPU. Additionally, the BM1684X processor incorporates a 64-input, 64-output, 8-bit crossbar within the lane, facilitating high-performance data gathering. This crossbar design enhances data gathering capabilities, enabling efficient data processing and manipulation within the TPU architecture. Furthermore, BM1684X offers three distinct memory access modes, showing the processor's versatility in addressing a wide range of AI processing needs and optimizing DRAM utilization for various tasks and workloads. Finally, we design a TPU-MLIR toolchain, highlighting its rich features such as unified processing of multiple frameworks, hierarchical design of model abstractions, correctness guarantees, and traceability of each transformation step. BM1684X excels in providing high-performance computing for a variety of AI models including large models, demonstrating its capabilities through comprehensive evaluations with industry-leading peers.

## 中文摘要

本文介绍 SOPHGO 推出的前沿 AI 处理器 BM1684X，旨在满足广泛 AI 应用的高要求。首先，我们采用数据宽度极大的 SIMD 架构，缩小指令单元的面积占比，大幅提升算力密度。其次，在 EU 内定制专用加速指令可实现动态流水线执行，从而减少指令总数与执行时间；该定制增强了 TPU 处理 RQ 与 DQ 运算的性能，而这些运算对 AI 计算至关重要。第三，TPU 内的 CUBE 阵列在特征图的通道维度上实现 64 对 INT8 操作数的乘加运算；通过以加法树替代传统加法器，该实现显著降低面积与功耗，优化了 TPU 的效率。此外，BM1684X 处理器在 lane 内集成了一个 64 输入、64 输出、8 比特的交叉开关，支持高性能数据收集；这种交叉开关设计增强了数据收集能力，使 TPU 架构内能够高效地处理与操纵数据。再者，BM1684X 提供三种不同的访存模式，展现出该处理器在满足广泛 AI 处理需求、并为各类任务与工作负载优化 DRAM 利用率方面的通用性。最后，我们设计了 TPU-MLIR 工具链，突出其丰富特性，例如多框架统一处理、模型抽象的层次化设计、正确性保证以及每一步变换的可追溯性。BM1684X 在为包括大模型在内的多种 AI 模型提供高性能计算方面表现出色，并通过与业界领先同行的全面评估展示了其能力。

## 英文关键词

AI processor; TPU; instruction set; microarchitecture; toolchain

## 中文关键词

AI 处理器；TPU；指令集；微架构；工具链

[返回 Session 10A](index.md) · [MICRO 2024 主页](../index.md)
