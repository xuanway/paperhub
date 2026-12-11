---
title: "Splitwise: Efficient Generative LLM Inference Using Phase Splitting"
description: "ISCA 2024 · Session 2 · Splitwise：利用阶段拆分实现高效的生成式 LLM 推理"
tags:
  - "ISCA2024"
  - "Large language models"
  - "Cluster deployments"
  - "Scheduling"
---

# Splitwise: Efficient Generative LLM Inference Using Phase Splitting

**中文标题：** Splitwise：利用阶段拆分实现高效的生成式 LLM 推理

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Pratyush Patel, Esha Choukse, Chaojie Zhang, Aashaka Shah, Inigo Goiri, Saeed Maleki, Ricardo Bianchini

**来源：** ISCA 2024，pp. 118–132；[DOI](https://doi.org/10.1109/ISCA59077.2024.00019)

## 英文摘要

Generative large language model (LLM) applications are growing rapidly, leading to large-scale deployments of expensive and power-hungry GPUs. Our characterization of LLM inference shows that each inference request undergoes two phases: a compute-intensive prompt computation phase and a memory-intensive token generation phase, each with distinct latency, throughput, memory, and power characteristics. Despite state-of-the-art batching and scheduling, the token generation phase underutilizes compute resources. Unlike prompt computation, token generation does not need the compute capability of the latest GPUs and can be run with lower power and cost. Based on these insights, we propose Splitwise, a model deployment and scheduling technique that splits the two phases of LLM inference requests on to separate machines. Splitwise enables phase-specific resource management using hardware that is well suited for each phase. Request state is transferred efficiently between machines using optimized network libraries on the fast back-plane interconnects available in today's GPU clusters. Using Splitwise, we design homogeneous and heterogeneous LLM inference clusters optimized for throughput, cost, and power. Compared to current designs, Splitwise clusters achieve up to 1.4× higher throughput at 20% lower cost. Alternatively, they can deliver 2.35× more throughput under the same power and cost budgets.

## 中文摘要

生成式大语言模型（LLM）应用正在快速增长，导致昂贵且高功耗的 GPU 被大规模部署。我们对 LLM 推理的刻画表明，每个推理请求都要经历两个阶段：计算密集的提示（prompt）计算阶段和访存密集的令牌（token）生成阶段，二者在时延、吞吐、内存和功耗特性上都各不相同。尽管采用了最先进的批处理与调度技术，令牌生成阶段仍然未能充分利用计算资源。与提示计算不同，令牌生成不需要最新 GPU 的计算能力，可以用更低的功耗和成本来运行。基于这些洞见，我们提出 Splitwise，这是一种模型部署与调度技术，它将 LLM 推理请求的两个阶段拆分到不同的机器上。Splitwise 利用适合各阶段的硬件来实现阶段特定的资源管理。请求状态借助当今 GPU 集群中可用的高速背板互连上的优化网络库在机器之间高效传输。使用 Splitwise，我们设计了针对吞吐、成本和功耗优化的同构与异构 LLM 推理集群。与当前的设计相比，Splitwise 集群在成本降低 20% 的同时实现最高 1.4× 的吞吐提升；或者，它们可以在相同的功耗与成本预算下提供 2.35× 的吞吐。

## 英文关键词

Large language models; Cluster deployments; Scheduling; GPUs; Inference efficiency; Machine learning; Resource management

## 中文关键词

大语言模型；集群部署；调度；GPU；推理效率；机器学习；资源管理

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
