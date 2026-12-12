---
title: "Cross-Layer Reliability Evaluation and Efficient Hardening of Large Vision Transformers Models"
description: "DAC 2024 · Challenging the Autonomy Challenges · 大规模视觉 Transformer 模型的跨层可靠性评估与高效加固"
tags:
  - "DAC2024"
  - "Vision Transformers"
  - "transient faults"
  - "neutron beam experiments"
---

# Cross-Layer Reliability Evaluation and Efficient Hardening of Large Vision Transformers Models

**中文标题：** 大规模视觉 Transformer 模型的跨层可靠性评估与高效加固

**所属 Session：** [Challenging the Autonomy Challenges](index.md) · [DAC 2024](../index.md)

**作者：** Angeliki Kritikakou

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a291；[DOI](https://doi.org/10.1145/3649329.3655688)

## 英文摘要

Vision Transformers (ViTs) are highly accurate Machine Learning (ML) models. However, their large size and complexity increase the expected error rate due to hardware faults. Measuring the error rate of large ViT models is challenging, as conventional microarchitectural fault simulations can take years to produce statistically significant data. This paper proposes a two-level evaluation based on data collected through more than 70 hours of neutron beam experiments and more than 600 hours of software fault simulation. We consider 12 ViT models executed in 2 NVIDIA GPU architectures. We first characterize the fault model in ViT's kernels to identify the faults more likely to propagate to the output. We then design dedicated procedures efficiently integrated into the ViT to locate and correct these faults. We propose Maximum corrupted Malicious values (MaxiMals), an experimentally tuned low-cost mitigation solution to reduce the impact of transient faults on ViTs. We demonstrate that MaxiMals can correct 90.7% of critical failures, with execution time overheads as low as 5.61%.

## 中文摘要

视觉 Transformer（ViT）是精度很高的机器学习（ML）模型。然而，其庞大的规模与复杂度使硬件故障导致的预期错误率上升。测量大型 ViT 模型的错误率极具挑战性，因为传统的微架构故障仿真可能需要数年时间才能产生具有统计意义的数据。本文提出一种两级评估方法，其数据来自超过 70 小时的中子束实验和超过 600 小时的软件故障仿真。我们考察了在 2 种 NVIDIA GPU 架构上执行的 12 个 ViT 模型。我们首先刻画 ViT 内核中的故障模型，以识别更可能传播到输出的故障。随后，我们设计了可高效集成到 ViT 中的专用流程来定位并纠正这些故障。我们提出 Maximum corrupted Malicious values（MaxiMals），一种经实验调优的低成本缓解方案，用于降低瞬态故障对 ViT 的影响。我们证明 MaxiMals 可纠正 90.7% 的关键故障，而执行时间开销低至 5.61%。

## 英文关键词

Vision Transformers ; transient faults ; neutron beam experiments ; fault model characterization ; MaxiMals mitigation

## 中文关键词

视觉 Transformer；瞬态故障；中子束实验；故障模型刻画；MaxiMals 缓解方案

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
