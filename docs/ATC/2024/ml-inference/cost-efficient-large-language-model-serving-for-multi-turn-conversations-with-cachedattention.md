---
title: "Cost-Efficient Large Language Model Serving for Multi-turn Conversations with CachedAttention"
description: "ATC 2024 · ML Inference · 利用 CachedAttention 实现多轮对话的高性价比大语言模型服务"
tags:
  - "ATC2024"
  - "LLM serving"
  - "KV cache"
  - "multi-turn conversations"
---

# Cost-Efficient Large Language Model Serving for Multi-turn Conversations with CachedAttention

**中文标题：** 利用 CachedAttention 实现多轮对话的高性价比大语言模型服务

**所属 Session：** [ML Inference](index.md) · [ATC 2024](../index.md)

**作者：** Bin Gao, Zhuomin He, Puru Sharma, Qingxuan Kang, Djordje Jevdjic, Junbo Deng, Xingkun Yang, Zhou Yu, Pengfei Zuo

**来源：** ATC 2024，pp. 111–126；[官方页面](https://www.usenix.org/conference/atc24/presentation/gao-bin-cost)

## 英文摘要

Interacting with humans through multi-turn conversations is a fundamental feature of large language models (LLMs). However, existing LLM serving engines executing multi-turn conversations are inefficient due to the need to repeatedly compute the key-value (KV) caches of historical tokens, incurring high serving costs. To address the problem, this paper proposes CachedAttention, a new attention mechanism that enables reuse of KV caches across multi-turn conversations, significantly reducing the repetitive computation overheads. CachedAttention maintains a hierarchical KV caching system that leverages cost-effective memory/storage mediums to save KV caches for all requests. To reduce KV cache access overheads from slow mediums, CachedAttention employs layer-wise pre-loading and asynchronous saving schemes to overlap the KV cache access with the GPU computation. To ensure that the KV caches to be accessed are placed in the fastest hierarchy, CachedAttention employs scheduler-aware fetching and eviction schemes to consciously place the KV caches in different layers based on the hints from the inference job scheduler. To avoid the invalidation of the saved KV caches incurred by context window overflow, CachedAttention enables the saved KV caches to remain valid via decoupling the positional encoding and effectively truncating the KV caches. Extensive experimental results demonstrate that CachedAttention significantly decreases the time to the first token (TTFT) by up to 87%, improves the prompt prefilling throughput by up to 7.8× for multi-turn conversations, and reduces the end-to-end inference cost by up to 70%.

## 中文摘要

通过多轮对话与人交互是大语言模型（LLM）的一项基本能力。然而，现有执行多轮对话的 LLM 服务引擎效率低下，因为需要重复计算历史 token 的键值（KV）缓存，导致服务成本高昂。为解决该问题，本文提出 CachedAttention，一种新的注意力机制，使 KV 缓存能够在多轮对话之间复用，从而显著减少重复计算开销。CachedAttention 维护一个层次化的 KV 缓存系统，利用高性价比的内存/存储介质为所有请求保存 KV 缓存。为降低从慢速介质访问 KV 缓存的开销，CachedAttention 采用逐层预加载与异步保存方案，将 KV 缓存访问与 GPU 计算重叠起来。为确保将要访问的 KV 缓存被放置在最快的层级中，CachedAttention 采用调度器感知的取用与淘汰方案，根据推理作业调度器给出的提示，有意识地将 KV 缓存放置在不同层级。为避免上下文窗口溢出导致已保存的 KV 缓存失效，CachedAttention 通过将位置编码解耦并有效地截断 KV 缓存，使已保存的 KV 缓存保持有效。大量实验结果表明，CachedAttention 将首令牌时延（TTFT）最多降低 87%，将多轮对话的提示预填充吞吐量最多提升 7.8×，并将端到端推理成本最多降低 70%。

## 英文关键词

LLM serving ; KV cache ; multi-turn conversations ; hierarchical caching ; TTFT

## 中文关键词

LLM 服务；KV 缓存；多轮对话；层次化缓存；首令牌时延

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
