---
title: "Mind the Gap: Attainable Data Movement and Operational Intensity Bounds for Tensor Algorithms"
description: "ISCA 2024 · Session 2 · Mind the Gap：张量算法可达到的数据移动与操作强度界限"
tags:
  - "ISCA2024"
  - "Data Movement"
  - "Tensor Algorithms"
  - "Design Space Exploration"
---

# Mind the Gap: Attainable Data Movement and Operational Intensity Bounds for Tensor Algorithms

**中文标题：** Mind the Gap：张量算法可达到的数据移动与操作强度界限

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Qijing Huang, Po-An Tsai, Joel S. Emer, Angshuman Parashar

**来源：** ISCA 2024，pp. 150–166；[DOI](https://doi.org/10.1109/ISCA59077.2024.00021)

## 英文摘要

The architectural design-space exploration (or DSE) process—whether manual or automated—benefits greatly from knowing the limits of the metrics of interest in advance. Data movement is rapidly emerging as a critical metric for DSE due to its increasing impact on both performance and energy efficiency. Unfortunately, the commonly used algorithmic minimum (or "compulsory misses") limit for data movement is extremely loose, limiting its utility in design-space search. In this paper, we present Orojenesis, an approach to compute data movement limits (or bounds) for tensor algorithms. Unlike algorithmic-minimum bounds, Orojenesis comprehends reuse and the ability of a buffer (such as a cache or scratchpad) to exploit reuse to reduce data movement. Orojenesis provides a bound that no dataflow or mapping can possibly exceed under varying on-chip buffer capacity constraints, including mappings that fuse a sequence of tensor operations to exploit producer-consumer reuse. Orojenesis produces a plot that shows the relationship between a buffer's size and the lower data movement limit to/from the next level in a memory hierarchy. This plot, dubbed a ski-slope diagram, allows designers to gain critical insights into the behavior of a workload as a function of storage capacity. This analysis can inform early high-level design decisions before embarking on thorough design space searches. We use Orojenesis to analyze a set of valuable tensor algorithms including batched and grouped matrix multiplications, convolutions, and sequences of operations in Large Language Models (LLMs). Our analysis reveals a range of architectural insights, including the fact that attainable data movement can be orders-of-magnitude higher than algorithmic minimum, that there exists a sweet spot between SRAM and compute resource provisioning for optimal throughput, and that up to 5.6× data movement reduction can be achieved with fusion with a buffer capacity of 320MB for the GPT-3-6.7b LLM.

## 中文摘要

体系结构设计空间探索（design-space exploration，DSE）过程——无论是手工的还是自动化的——都能从预先知晓关注指标的极限中获益良多。由于数据移动对性能和能效的影响日益增大，它正迅速成为 DSE 的一项关键指标。遗憾的是，常用的数据移动算法最小值（即“强制性缺失”）界限极为宽松，限制了它在设计空间搜索中的实用性。本文提出 Orojenesis，一种为张量算法计算数据移动极限（或界限）的方法。与算法最小值界限不同，Orojenesis 理解重用（reuse），以及缓冲区（例如缓存或暂存器）利用重用以减少数据移动的能力。Orojenesis 给出的界限是：在不同的片上缓冲区容量约束下，任何数据流或映射都不可能超越该界限，其中也包括将一系列张量操作融合以利用生产者—消费者重用的映射。Orojenesis 生成一张图，展示缓冲区大小与访问存储器层次中下一级的数据移动下界之间的关系。这张图被称为“滑雪坡”（ski-slope）图，使设计者能够获得关于工作负载随存储容量变化行为的关键洞见。这种分析可以在开展详尽的设计空间搜索之前，为早期高层设计决策提供依据。我们使用 Orojenesis 分析了一组有价值的张量算法，包括批量与分组矩阵乘法、卷积，以及大语言模型（LLM）中的操作序列。我们的分析揭示了一系列架构洞见，包括：可达到的数据移动可能比算法最小值高出若干数量级；在 SRAM 与计算资源的配置之间存在一个实现最优吞吐的甜点（sweet spot）；对于 GPT-3-6.7b 大语言模型，在 320MB 缓冲区容量下通过融合可实现最高 5.6× 的数据移动削减。

## 英文关键词

（原文未给出关键词）

## 中文关键词

数据移动；张量算法；设计空间探索；片上缓冲重用；算子融合

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
