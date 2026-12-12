---
title: "Low-Complexity Algorithmic Test Generation for Neuromorphic Chips"
description: "DAC 2024 · Advanced in Silicon Lifecycle Management & Test · 面向神经形态芯片的低复杂度算法化测试生成"
tags:
  - "DAC2024"
  - "neuromorphic chip testing"
  - "algorithmic test generation"
  - "fault activation"
---

# Low-Complexity Algorithmic Test Generation for Neuromorphic Chips

**中文标题：** 面向神经形态芯片的低复杂度算法化测试生成

**所属 Session：** [Advanced in Silicon Lifecycle Management & Test](index.md) · [DAC 2024](../index.md)

**作者：** Hsu-Yu Huang, Chu-Yun Hsiao, Tsung-Te Liu, James Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a82；[DOI](https://doi.org/10.1145/3649329.3655916)

## 英文摘要

Neuromorphic chips are promising hardware implementations for artificial intelligence (AI) applications owing to their low power consumption. However, neuromorphic chips are difficult to test since they have many potential configurations but lack design for testability (DfT). We propose an algorithmic test generation method for neuromorphic chips without DfT, including fault activation and fault propagation. Fault activation differentiates a neuron's good output and faulty output. Fault propagation sensitizes fault effects to differentiate outputs of faulty chips and good chips. On an 𝐿-layer Spiking Neural Network (SNN) model, we achieve 100% fault coverage using 𝑂(𝐿) test configurations and test patterns under negligible or no weight variation. Our results show that test effectiveness is maintained even with 4-bit weight quantization. We incur no test escape and overkill even under 10% weight variation. Our total test length is over 73K times shorter than previous works.

## 中文摘要

神经形态芯片因其低功耗而成为人工智能（AI）应用极具前景的硬件实现。然而，神经形态芯片难以测试，因为它们具有众多潜在配置却缺乏可测试性设计（DfT）。我们提出了一种面向无 DfT 神经形态芯片的算法化测试生成方法，包括故障激活与故障传播。故障激活用于区分神经元的正常输出与故障输出。故障传播则将故障效应敏化，以区分故障芯片与正常芯片的输出。在一个 𝐿 层脉冲神经网络（SNN）模型上，在权重变化可忽略或无权重变化的情况下，我们使用 𝑂(𝐿) 个测试配置和测试图案实现了 100% 的故障覆盖率。我们的结果表明，即使在 4-bit 权重量化下，测试有效性仍然得以保持。即使在 10% 的权重变化下，我们也没有出现测试逃逸和过度测试（overkill）。我们的总测试长度比已有工作短 73K 倍以上。

## 英文关键词

neuromorphic chip testing ; algorithmic test generation ; fault activation ; spiking neural network ; fault coverage

## 中文关键词

神经形态芯片测试；算法化测试生成；故障激活；脉冲神经网络；故障覆盖率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
