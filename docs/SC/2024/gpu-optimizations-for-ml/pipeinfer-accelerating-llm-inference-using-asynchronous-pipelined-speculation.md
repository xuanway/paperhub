---
title: "PipeInfer: Accelerating LLM Inference using Asynchronous Pipelined Speculation"
description: "SC 2024 · GPU Optimizations for ML · PipeInfer：利用异步流水线推测加速 LLM 推理"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Cloud Computing"
---

# PipeInfer: Accelerating LLM Inference using Asynchronous Pipelined Speculation

**中文标题：** PipeInfer：利用异步流水线推测加速 LLM 推理

**所属 Session：** [GPU Optimizations for ML](index.md) · [SC 2024](../index.md)

**作者：** Branden Butler, Sixing Yu, Arya Mazaheri, Ali Jannesari

**来源：** SC 2024，pp. 624–642；[DOI](https://doi.org/10.1109/SC41406.2024.00046)

## 英文摘要

Inference of Large Language Models (LLMs) across computer clusters has become a focal point of research in recent times, with many acceleration techniques taking inspiration from CPU speculative execution. These techniques reduce bottlenecks associated with memory bandwidth, but also increase end-to-end latency per inference run, requiring high speculation acceptance rates to improve performance. Combined with a variable rate of acceptance across tasks, speculative inference techniques can result in reduced performance. Additionally, pipeline-parallel designs require many user requests to maintain maximum utilization. As a remedy, we propose PipeInfer, a pipelined speculative acceleration technique to reduce inter-token latency and improve system utilization for single-request scenarios while also improving tolerance to low speculation acceptance rates and low-bandwidth interconnects. PipeInfer exhibits up to a 2.15× improvement in generation speed over standard speculative inference. PipeInfer achieves its improvement through Continuous Asynchronous Speculation and Early Inference Cancellation, the former improving latency and generation speed by running single-token inference simultaneously with several speculative runs, while the latter improves speed and latency by skipping the computation of invalidated runs, even in the middle of inference.

## 中文摘要

近年来，跨计算机集群的大语言模型（LLM）推理已成为研究焦点，许多加速技术从 CPU 推测执行中汲取灵感。这些技术缓解了与内存带宽相关的瓶颈，但也增加了每次推理运行的端到端延迟，因此需要较高的推测接受率才能提升性能。加之不同任务之间的接受率存在差异，推测推理技术反而可能导致性能下降。此外，流水线并行设计需要大量用户请求才能维持最大利用率。作为解决方案，我们提出 PipeInfer，一种流水线推测加速技术，用于降低 token 间延迟、提升单请求场景下的系统利用率，同时改善对低推测接受率和低带宽互连的容忍度。与标准推测推理相比，PipeInfer 的生成速度最高提升 2.15×。PipeInfer 通过持续异步推测（Continuous Asynchronous Speculation）与提前推理取消（Early Inference Cancellation）实现上述改进：前者通过将单 token 推理与多个推测运行同时执行来改善延迟和生成速度，后者则通过跳过已失效运行的计算（即使处于推理中途）来改善速度和延迟。

## 英文关键词

large language models, inference, speculation, acceleration, distributed, parallel

## 中文关键词

大语言模型；推理；推测；加速；分布式；并行

[返回 GPU Optimizations for ML](index.md) · [SC 2024 主页](../index.md)
