---
title: "SpecPIM: Accelerating Speculative Inference on PIM-Enabled System via Architecture-Dataflow Co-Exploration"
description: "ASPLOS 2024 · Session 6B · SpecPIM：通过架构-数据流协同探索在 PIM 系统上加速投机推理"
tags:
  - "ASPLOS2024"
  - "near-memory processing"
  - "large language models"
  - "speculative inference"
---

# SpecPIM: Accelerating Speculative Inference on PIM-Enabled System via Architecture-Dataflow Co-Exploration

**中文标题：** SpecPIM：通过架构-数据流协同探索在 PIM 系统上加速投机推理

**所属 Session：** [Session 6B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Cong Li, Zhe Zhou, Size Zheng, Jiaxi Zhang, Yun Liang, Guangyu Sun

**来源：** ASPLOS 2024 第 3 卷，pp. 950–965；[DOI](https://doi.org/10.1145/3620666.3651352)

## 英文摘要

Generative large language models’ (LLMs) inference suffers from inefficiency because of the token dependency brought by autoregressive decoding. Recently, speculative inference has been proposed to alleviate this problem, which introduces small language models to generate draft tokens and adopts the original large language model to conduct verification. Although speculative inference can enhance the efficiency of the decoding procedure, we find that it presents variable resource demands due to the distinct computation patterns of the models used in speculative inference. This variability impedes the full realization of speculative inference’s acceleration potential in current systems. To tackle this problem, we propose SpecPIM to accelerate speculative inference on the PIM-enabled system. SpecPIM aims to boost the performance of speculative inference by extensively exploring the heterogeneity brought by both the algorithm and the architecture. To this end, we construct the architecture design space to satisfy each model’s disparate resource demands and dedicate the dataflow design space to fully utilize the system’s hardware resources. Based on the co-design space, we propose a design space exploration (DSE) framework to provide the optimal design under different target scenarios. Compared with speculative inference on GPUs and existing PIM-based LLM accelerators, SpecPIM achieves 1.52×/2.02× geomean speedup and 6.67×/2.68× geomean higher energy efficiency.

## 中文摘要

生成式大语言模型（LLM）的推理因自回归解码带来的词元依赖而效率不高。近期提出了投机推理来缓解这一问题，它引入小语言模型生成草稿词元，并采用原始大语言模型进行验证。尽管投机推理能提升解码过程的效率，但我们发现，由于投机推理中所用模型的计算模式不同，它呈现出多变的资源需求。这种多变性阻碍了在现有系统中充分实现投机推理的加速潜力。为解决这一问题，我们提出 SpecPIM，在启用 PIM 的系统上加速投机推理。SpecPIM 旨在通过充分探索算法与架构两方面带来的异构性来提升投机推理的性能。为此，我们构建架构设计空间以满足各模型不同的资源需求，并专门构建数据流设计空间以充分利用系统的硬件资源。基于这一协同设计空间，我们提出一个设计空间探索（DSE）框架，以在不同目标场景下给出最优设计。与 GPU 上的投机推理以及现有基于 PIM 的 LLM 加速器相比，SpecPIM 分别取得 1.52×/2.02× 的几何平均加速与 6.67×/2.68× 的几何平均更高能效。

## 英文关键词

near-memory processing ; large language models ; speculative inference ; domain-specific accelerator

## 中文关键词

近存处理；大语言模型；投机推理；专用加速器

[返回 Session 6B](index.md) · [ASPLOS 2024 主页](../index.md)