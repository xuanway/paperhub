---
title: "LLMCompass: Enabling Efficient Hardware Design for Large Language Model Inference"
description: "ISCA 2024 · Session 9A · LLMCompass：面向大语言模型推理的高效硬件设计使能"
tags:
  - "ISCA2024"
  - "Large language model"
  - "performance model"
  - "area model"
---

# LLMCompass: Enabling Efficient Hardware Design for Large Language Model Inference

**中文标题：** LLMCompass：面向大语言模型推理的高效硬件设计使能

**所属 Session：** [Session 9A](index.md) · [ISCA 2024](../index.md)

**作者：** Hengrui Zhang, August Ning, Rohan Baskar Prabhakar, David Wentzlaff

**来源：** ISCA 2024，pp. –；[DOI](https://doi.org/10.1109/ISCA59077.2024.00082)

## 英文摘要

The past year has witnessed the increasing popularity of Large Language Models (LLMs). Their unprecedented scale and associated high hardware cost have impeded their broader adoption, calling for efficient hardware designs. With the large hardware needed to simply run LLM inference, evaluating different hardware designs becomes a new bottleneck. This work introduces LLMCompass1, a hardware evaluation framework for LLM inference workloads. LLMCompass is fast, accurate, versatile, and able to describe and evaluate different hardware designs. LLMCompass includes a mapper to automatically find performance-optimal mapping and scheduling. It also incorporates an area-based cost model to help architects reason about their design choices. Compared to real-world hardware, LLMCompass' estimated latency achieves an average 10.9% error rate across various operators with various input sizes and an average 4.1% error rate for LLM inference. With LLMCompass, simulating a 4-NVIDIA A100 GPU node running GPT-3 175B inference can be done within 16 minutes on commodity hardware, including 26,400 rounds of the mapper's parameter search. With the aid of LLMCompass, this work draws architectural implications and explores new cost-effective hardware designs. By reducing the compute capability or replacing High Bandwidth Memory (HBM) with traditional DRAM, these new designs can achieve as much as 3.41x improvement in performance/cost 1.41x improvement in performance compared to an NVIDIA A100, making them promising choices for democratizing LLMs.

## 中文摘要

过去一年间，大语言模型（LLM）日益流行。其空前的规模以及随之而来的高昂硬件成本阻碍了它们的更广泛应用，因而呼唤高效的硬件设计。仅运行 LLM 推理就需要大量的硬件，这使得评估不同的硬件设计成为一个新的瓶颈。本工作提出 LLMCompass1，一个面向 LLM 推理负载的硬件评估框架。LLMCompass 快速、准确、通用，并且能够描述和评估不同的硬件设计。LLMCompass 包含一个映射器（mapper），用于自动地寻找性能最优的映射与调度方案。它还集成了一个基于面积的代价模型（area-based cost model），以帮助体系结构设计者对其设计选择进行推理分析。与真实硬件相比，LLMCompass 所估计的延迟在具有各种输入规模的各种算子上平均误差率为 10.9%，在 LLM 推理上平均误差率为 4.1%。借助 LLMCompass，在商用硬件上模拟一个由 4 块 NVIDIA A100 GPU 组成的节点运行 GPT-3 175B 推理可在 16 分钟内完成，其中包含 26,400 轮映射器的参数搜索。在 LLMCompass 的辅助下，本工作总结出体系结构层面的启示，并探索了新的高性价比硬件设计。通过降低算力或将高带宽内存（High Bandwidth Memory, HBM）替换为传统 DRAM，这些新设计相较 NVIDIA A100 最多可实现 3.41× 的性能/成本提升以及 1.41× 的性能提升，使它们成为推动 LLM 平民化的有前景的选择。

## 英文关键词

Large language model; performance model; area model; cost model; accelerator

## 中文关键词

大语言模型；性能模型；面积模型；成本模型；加速器

[返回 Session 9A](index.md) · [ISCA 2024 主页](../index.md)
