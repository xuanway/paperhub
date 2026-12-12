---
title: "On the Design of Novel Attention Mechanism for Enhanced Efficiency of Transformers"
description: "DAC 2024 · Do-More-with-Less: Optimizing AI Models for Inference Efficiencies · 面向提升 Transformer 效率的新型基于 XOR 的注意力机制设计"
tags:
  - "DAC2024"
  - "xor-based attention"
  - "information entropy"
  - "hardware efficiency"
---

# On the Design of Novel Attention Mechanism for Enhanced Efficiency of Transformers

**中文标题：** 面向提升 Transformer 效率的新型基于 XOR 的注意力机制设计

**所属 Session：** [Do-More-with-Less: Optimizing AI Models for Inference Efficiencies](index.md) · [DAC 2024](../index.md)

**作者：** Sumit Jha, Susmit Jha, Rickard Ewetz, Alvaro Velasquez

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a315；[DOI](https://doi.org/10.1145/3649329.3658253)

## 英文摘要

We present a new xor-based attention function for efficient hardware implementation of transformers. While the standard attention mechanism relies on matrix multiplication between the key and the transpose of the query, we propose replacing the computation of this attention function with bitwise xor operations. We mathematically analyze the information-theoretic properties of the standard multiplication-based attention, demonstrating that it preserves input entropy, and then computationally show that the xor-based attention approximately preserves the entropy of its input despite small variations in correlations between the inputs. Across various admittedly simple tasks, including arithmetic, sorting, and text generation, we show comparable performance to baseline methods using scaled GPT models. The xor-based computation of the attention function shows substantial improvement in power consumption, latency, and circuit area compared to the corresponding multiplication-based attention function. This hardware efficiency makes xor-based attention more compelling for the deployment of transformers under tight resource constraints, opening new application domains in sustainable energy-efficient computing. Additional optimizations to the xor-based attention function can further improve efficiency of transformers.

## 中文摘要

我们提出一种新的基于 XOR 的注意力函数，用于 Transformer 的高效硬件实现。标准注意力机制依赖于键与查询转置之间的矩阵乘法，而我们提出以按位 XOR 运算替代该注意力函数的计算。我们从数学上分析了标准基于乘法的注意力的信息论性质，证明其保持输入熵；随后通过计算表明，基于 XOR 的注意力尽管输入之间的相关性存在微小变化，仍可近似保持其输入的熵。在包括算术、排序和文本生成在内的多种（诚然较为简单的）任务上，我们使用带缩放的 GPT 模型展示了与基线方法相当的性能。相比相应的基于乘法的注意力函数，注意力函数的基于 XOR 的计算在功耗、延迟和电路面积上均有显著改进。这种硬件效率使基于 XOR 的注意力在资源紧张的条件下部署 Transformer 时更具吸引力，并开辟了可持续高能效计算的新应用领域。对基于 XOR 的注意力函数的进一步优化可继续提升 Transformer 的效率。

## 英文关键词

xor-based attention ; information entropy ; hardware efficiency ; transformers ; bitwise operations

## 中文关键词

基于 XOR 的注意力；信息熵；硬件效率；Transformer；按位运算

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
