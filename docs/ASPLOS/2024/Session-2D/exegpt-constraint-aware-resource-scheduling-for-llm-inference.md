---
title: "ExeGPT: Constraint-Aware Resource Scheduling for LLM Inference"
description: "ASPLOS 2024 · Session 2D · ExeGPT：面向 LLM 推理的约束感知资源调度"
tags:
  - "ASPLOS2024"
  - "LLM Inference"
  - "Scheduling Optimization"
---

# ExeGPT: Constraint-Aware Resource Scheduling for LLM Inference

**中文标题：** ExeGPT：面向 LLM 推理的约束感知资源调度

**所属 Session：** [Session 2D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hyungjun Oh, Kihong Kim, Jaemin Kim, Sungkyun Kim, Junyeol Lee, Du-seong Chang, Jiwon Seo

**来源：** ASPLOS 2024 第 2 卷，pp. 369–384；[DOI](https://doi.org/10.1145/3620665.3640383)

## 英文摘要

This paper presents ExeGPT, a distributed system designed for constraint-aware LLM inference. ExeGPT finds and runs with an optimal execution schedule to maximize inference throughput while satisfying a given latency constraint. By leveraging the distribution of input and output sequences, it effectively allocates resources and determines optimal execution configurations, including batch sizes and partial tensor parallelism. We also introduce two scheduling strategies based on Round-Robin Allocation and Workload-Aware Allocation policies, suitable for different NLP workloads. We evaluate ExeGPT on six LLM instances of T5, OPT, and GPT-3 and five NLP tasks, each with four distinct latency constraints. Compared to FasterTransformer, ExeGPT achieves up to 15.2× improvements in throughput and 6× improvements in latency. Overall, ExeGPT achieves an average throughput gain of 2.9× across twenty evaluation scenarios. Moreover, when adapting to changing sequence distributions, the cost of adjusting the schedule in ExeGPT is reasonably modest. ExeGPT proves to be an effective solution for optimizing and executing LLM inference for diverse NLP workload and serving conditions.

## 中文摘要

本文提出 ExeGPT，一个为约束感知 LLM 推理设计的分布式系统。ExeGPT 寻找并采用最优执行调度来运行，从而在满足给定时延约束的同时最大化推理吞吐。通过利用输入与输出序列的分布，它有效地分配资源并确定最优执行配置，包括批大小与部分张量并行。我们还引入了两种基于轮询分配（Round-Robin Allocation）与负载感知分配（Workload-Aware Allocation）策略的调度策略，适用于不同的 NLP 负载。我们在 T5、OPT 与 GPT-3 的六个 LLM 实例以及五个 NLP 任务上评估 ExeGPT，每个任务有四种不同的时延约束。与 FasterTransformer 相比，ExeGPT 在吞吐上最高提升 15.2×，在时延上最高提升 6×。总体而言，ExeGPT 在二十个评估场景中取得平均 2.9× 的吞吐增益。此外，在适应变化的序列分布时，ExeGPT 调整调度的代价相当有限。ExeGPT 被证明是面向多样 NLP 负载与服务条件、优化并执行 LLM 推理的有效解决方案。

## 英文关键词

LLM Inference ; Scheduling Optimization

## 中文关键词

LLM 推理；调度优化

[返回 Session 2D](index.md) · [ASPLOS 2024 主页](../index.md)