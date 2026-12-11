---
title: "vTrain: A Simulation Framework for Evaluating Cost-effective and Compute-optimal Large Language Model Training"
description: "MICRO 2024 · Session 2A · vTrain：评估高性价比与计算最优大语言模型训练的仿真框架"
tags:
  - "MICRO2024"
  - "LLM Training"
  - "Simulation"
  - "Performance Modeling"
---

# vTrain: A Simulation Framework for Evaluating Cost-effective and Compute-optimal Large Language Model Training

**中文标题：** vTrain：评估高性价比与计算最优大语言模型训练的仿真框架

**所属 Session：** [Session 2A](index.md) · [MICRO 2024](../index.md)

**作者：** Jehyeon Bang, Yujeong Choi, Myeongwoo Kim, Yongdeok Kim, Minsoo Rhu

**来源：** MICRO 2024，pp. 153–167；[DOI](https://doi.org/10.1109/MICRO61859.2024.00021)

## 英文摘要

As large language models (LLMs) become widespread in various application domains, a critical challenge the AI community is facing is how to train these large AI models in a cost-effective manner. Existing LLM training plans typically employ a heuristic based parallel training strategy which is based on empirical observations rather than grounded upon a thorough examination of the search space of LLM parallelization. Such limitation renders existing systems to leave significant performance left on the table, wasting millions of dollars worth of training cost. This paper presents our profiling-driven simulator called vTrain, providing AI practitioners a fast yet accurate software framework to determine an efficient and cost-effective LLM training system configuration. We demonstrate vTrain's practicality through several case studies, e.g., effectively evaluating optimal training parallelization strategies that balances training time and its associated training cost, efficient multi-tenant GPU cluster schedulers targeting multiple LLM training jobs, and determining a compute-optimal LLM model architecture given a fixed compute budget.

## 中文摘要

随着大语言模型（LLM）在各应用领域日益普及，AI 界面临的关键挑战在于如何以高性价比的方式训练这些大型 AI 模型。现有 LLM 训练方案通常采用基于启发式的并行训练策略，这些策略依据经验观察而非对 LLM 并行化搜索空间的充分考察；这一局限使现有系统在性能上留有可观的提升空间，浪费了价值数百万美元的训练成本。本文提出以性能剖析驱动的模拟器 vTrain，为 AI 从业者提供一个快速而准确的软件框架，用以确定高效且高性价比的 LLM 训练系统配置。我们通过若干案例研究展示 vTrain 的实用性，例如：有效评估在训练时间与相关训练成本之间取得平衡的最优训练并行策略；面向多个 LLM 训练作业的高效多租户 GPU 集群调度器；以及在给定固定计算预算下确定计算最优的 LLM 模型架构。

## 英文关键词

large language model training; parallelization strategy; performance simulation; cost-effective training; compute-optimal model architecture

## 中文关键词

大语言模型训练；并行化策略；性能仿真；高性价比训练；计算最优模型架构

## 代码与研究制品

- 代码仓库（论文脚注声明开源）：[https://github.com/VIA-Research/vTrain](https://github.com/VIA-Research/vTrain)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 2A](index.md) · [MICRO 2024 主页](../index.md)
