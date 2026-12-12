---
title: "Accelerating the Training of Large Language Models using Efficient Activation Rematerialization and Optimal Hybrid Parallelism"
description: "ATC 2024 · ML Training · 使用高效激活重算与最优混合并行加速大语言模型的训练"
tags:
  - "ATC2024"
  - "large language models"
  - "activation rematerialization"
  - "hybrid parallelism"
---

# Accelerating the Training of Large Language Models using Efficient Activation Rematerialization and Optimal Hybrid Parallelism

**中文标题：** 使用高效激活重算与最优混合并行加速大语言模型的训练

**所属 Session：** [ML Training](index.md) · [ATC 2024](../index.md)

**作者：** Tailing Yuan, Yuliang Liu, Xucheng Ye, Shenglong Zhang, Jianchao Tan, Bin Chen, Chengru Song, Di Zhang, Kuaishou Technology

**来源：** ATC 2024，pp. 545–562；[官方页面](https://www.usenix.org/conference/atc24/presentation/yuan)

## 英文摘要

Recent advancements in training large-scale models have centered on optimizing activation strategies and exploring various approaches for enhancing activation-related operations, such as offloading and recomputing. However, there is room for further refinement in these strategies to improve the balance between computation and memory utilization. Another line of work explores different training parallelisms, which often require extensive parameter tuning and achieve suboptimal combinations of parallel options. To tackle these challenges, this paper introduces a novel method for losslessly accelerating the training of large language models. Specifically, two efficient activation rematerialization strategies are proposed: Pipeline-Parallel-Aware Offloading, which maximizes the utilization of host memory for storing activations, and Compute-Memory Balanced Checkpointing, which seeks a practical equilibrium between activation memory and computational efficiency. Additionally, the paper presents an extremely efficient searching method for optimizing parameters for hybrid parallelism, considering both offloading and checkpointing to achieve optimal performance. The efficacy of the proposed method is demonstrated through extensive experiments on public benchmarks with diverse model sizes and context window sizes. For example, the method significantly increases Model FLOPs Utilization (MFU) from 32.3% to 42.7% for a 175B Llama-like model with a context window size of 32,768 on 256 NVIDIA H800.

## 中文摘要

近期在大规模模型训练方面的进展，集中于优化激活策略以及探索各种增强激活相关操作的方法，例如卸载与重算。然而，这些策略仍有进一步改进的空间，以改善计算与内存利用之间的平衡。另一条研究路线探索不同的训练并行方式，但这些方法往往需要大量的参数调优，且得到的并行选项组合次优。为应对这些挑战，本文提出一种无损加速大语言模型训练的新方法。具体而言，提出了两种高效的激活重算策略：流水线并行感知卸载（Pipeline-Parallel-Aware Offloading），最大化利用主机内存来存储激活；以及计算-内存均衡检查点（Compute-Memory Balanced Checkpointing），在激活内存与计算效率之间寻求实用的平衡。此外，本文还提出一种极其高效的混合并行参数搜索方法，同时考虑卸载与检查点，以实现最优性能。通过在具有不同模型规模和上下文窗口大小的公开基准上进行大量实验，验证了所提方法的有效性。例如，在 256 块 NVIDIA H800 上，对于上下文窗口为 32,768 的 175B Llama 类模型，该方法把模型浮点运算利用率（MFU）从 32.3% 显著提升至 42.7%。

## 英文关键词

large language models ; activation rematerialization ; hybrid parallelism ; offloading ; checkpointing

## 中文关键词

大语言模型；激活重算；混合并行；卸载；检查点

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
