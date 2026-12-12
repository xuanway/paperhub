---
title: "PUZZLE: Efficiently Aligning Large Language Models through Light-Weight Context Switch"
description: "ATC 2024 · ML Inference · PUZZLE：通过轻量级上下文切换高效对齐大语言模型"
tags:
  - "ATC2024"
  - "LLM alignment"
  - "context switch"
  - "model orchestration"
---

# PUZZLE: Efficiently Aligning Large Language Models through Light-Weight Context Switch

**中文标题：** PUZZLE：通过轻量级上下文切换高效对齐大语言模型

**所属 Session：** [ML Inference](index.md) · [ATC 2024](../index.md)

**作者：** Kinman Lei, Yuyang Jin, Mingshu Zhai, Kezhao Huang, Haoxing Ye, Jidong Zhai

**来源：** ATC 2024，pp. 127–140；[官方页面](https://www.usenix.org/conference/atc24/presentation/lei)

## 英文摘要

Aligning Large Language Models (LLMs) is currently the primary method to ensure AI systems operate in an ethically responsible and socially beneficial manner. Its paradigm differs significantly from standard pre-training or fine-tuning processes, involving multiple models and workloads (context), and necessitates frequently switching execution, introducing significant overhead, such as parameter updates and data transfer, which poses a critical challenge: efficiently switching between different models and workloads. To address these challenges, we introduce PUZZLE , an efficient system for LLM alignment. We explore model orchestration as well as light-weight and smooth workload switching in aligning LLMs by considering the similarity between different workloads. Specifically, PUZZLE adopts a two-dimensional approach for efficient switching, focusing on both intraand inter-stage switching. Within each stage, switching costs are minimized by exploring model affinities and overlapping computation via time-sharing. Furthermore, a similarity-oriented strategy is employed to find the optimal inter-stage switch plan with the minimum communication cost. We evaluate PUZZLE on various clusters with up to 32 GPUs. Results show that PUZZLE achieves up to 2.12× speedup compared with the state-of-the-art RLHF training system DeepSpeed-Chat.

## 中文摘要

对齐大语言模型（LLM）目前是确保 AI 系统以合乎伦理、有益于社会的方式运行的主要方法。其范式与标准的预训练或微调过程显著不同，涉及多个模型与工作负载（上下文），并且需要频繁切换执行，从而引入大量开销（例如参数更新与数据传输），这带来了一个关键挑战：如何在不同模型与工作负载之间高效切换。为应对这些挑战，我们提出 PUZZLE，一个用于 LLM 对齐的高效系统。我们通过考虑不同工作负载之间的相似性，探索 LLM 对齐中的模型编排以及轻量、平滑的工作负载切换。具体而言，PUZZLE 采用二维方法来高效切换，同时关注阶段内切换与阶段间切换。在每个阶段内，通过探索模型亲和性并借助分时（time-sharing）重叠计算，将切换成本最小化。此外，我们采用一种面向相似性的策略来寻找通信成本最小的最优阶段间切换方案。我们在最多 32 块 GPU 的多种集群上评估了 PUZZLE。结果表明，与当前最先进的 RLHF 训练系统 DeepSpeed-Chat 相比，PUZZLE 取得最高 2.12× 的加速。

## 英文关键词

LLM alignment ; context switch ; model orchestration ; RLHF ; workload similarity

## 中文关键词

LLM 对齐；上下文切换；模型编排；RLHF；工作负载相似性

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
