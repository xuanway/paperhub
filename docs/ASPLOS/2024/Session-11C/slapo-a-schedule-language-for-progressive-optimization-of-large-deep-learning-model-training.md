---
title: "Slapo: A Schedule Language for Progressive Optimization of Large Deep Learning Model Training"
description: "ASPLOS 2024 · Session 11C · Slapo：面向大型深度学习模型训练渐进式优化的调度语言"
tags:
  - "ASPLOS2024"
  - "Schedule Language"
  - "Distributed Training"
  - "Compiler Optimization"
---

# Slapo: A Schedule Language for Progressive Optimization of Large Deep Learning Model Training

**中文标题：** Slapo：面向大型深度学习模型训练渐进式优化的调度语言

**所属 Session：** [Session 11C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hongzheng Chen, Cody Hao Yu, Shuai Zheng, Zhen Zhang, Zhiru Zhang, Yida Wang

**来源：** ASPLOS 2024 第 2 卷，pp. 1095–1111；[DOI](https://doi.org/10.1145/3620665.3640399)

## 英文摘要

Recent years have seen an increase in the development of large deep learning (DL) models, which makes training efficiency crucial. Common practice is struggling with the trade-off between usability and performance. On one hand, DL frameworks such as PyTorch use dynamic graphs to facilitate model developers at a price of sub-optimal model training performance. On the other hand, practitioners propose various approaches to improving the training efficiency by sacrificing some of the flexibility, ranging from making the graph static for more thorough optimization (e.g., XLA) to customizing optimization towards large-scale distributed training (e.g., DeepSpeed and Megatron-LM). In this paper, we aim to address the tension between usability and training efficiency through separation of concerns. Inspired by DL compilers that decouple the platform-specific optimizations of a tensor-level operator from its arithmetic definition, this paper proposes a schedule language, Slapo, to decouple model execution from definition. Specifically, Slapo works on a PyTorch model and uses a set of schedule primitives to convert the model for common model training optimizations such as high-performance kernels, effective 3D parallelism, and efficient activation checkpointing. Compared to existing optimization solutions, Slapo progressively optimizes the model “as-needed” through high-level primitives, and thus preserving programmability and debuggability for users to a large extent. Our evaluation results show that by scheduling the existing hand-crafted optimizations in a systematic way using Slapo, we are able to improve training throughput by up to 2.92× on a single machine with 8 NVIDIA V100 GPUs, and by up to 1.41× on multiple machines with up to 64 GPUs, when compared to the out-of-the-box performance of DeepSpeed and Megatron-LM.

## 中文摘要

近年来，大型深度学习（DL）模型的开发不断增加，使训练效率变得至关重要。常见做法在可用性与性能之间的权衡中挣扎。一方面，诸如 PyTorch 的 DL 框架使用动态图以便利模型开发者，代价是次优的模型训练性能。另一方面，实践者提出了各种提升训练效率的方法，但牺牲了部分灵活性，从将图静态化以获得更彻底的优化（例如 XLA），到面向大规模分布式训练定制优化（例如 DeepSpeed 与 Megatron-LM）。本文旨在通过关注点分离来化解可用性与训练效率之间的张力。受 DL 编译器将张量级算子的平台相关优化与其算术定义解耦的启发，本文提出一种调度语言 Slapo，将模型执行与模型定义解耦。具体而言，Slapo 作用于 PyTorch 模型，使用一组调度原语把模型转换为常见模型训练优化的形式，例如高性能核、有效的 3D 并行以及高效的激活检查点。与现有优化方案相比，Slapo 通过高层原语「按需」渐进地优化模型，从而在很大程度上保留了用户的可编程性与可调试性。我们的评估结果表明，当使用 Slapo 以系统化方式调度已有的手工优化时，与 DeepSpeed 和 Megatron-LM 的开箱即用性能相比，我们在配备 8 块 NVIDIA V100 GPU 的单机上将训练吞吐提升多达 2.92×，在多机最多 64 块 GPU 上提升多达 1.41×。

## 英文关键词

Schedule Language ; Distributed Training ; Compiler Optimization ; Deep Learning ; Large Language Models

## 中文关键词

调度语言；分布式训练；编译器优化；深度学习；大语言模型

[返回 Session 11C](index.md) · [ASPLOS 2024 主页](../index.md)