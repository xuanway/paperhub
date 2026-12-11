---
title: "Heterogeneous Acceleration Pipeline for Recommendation System Training"
description: "ISCA 2024 · Session 9A · 面向推荐系统训练的异构加速流水线"
tags:
  - "ISCA2024"
  - "Recommender Systems"
  - "Multi-Node Distributed Training"
  - "Accelerators"
---

# Heterogeneous Acceleration Pipeline for Recommendation System Training

**中文标题：** 面向推荐系统训练的异构加速流水线

**所属 Session：** [Session 9A](index.md) · [ISCA 2024](../index.md)

**作者：** Muhammad Adnan, Yassaman Ebrahimzadeh Maboud, Divya Mahajan, Prashant J. Nair

**来源：** ISCA 2024，pp. 1063–1079；[DOI](https://doi.org/10.1109/ISCA59077.2024.00081)

## 英文摘要

Recommendation models rely on deep learning networks and large embedding tables, resulting in computationally and memory-intensive processes. These models are typically trained using hybrid CPU-GPU or GPU-only configurations. The hybrid mode combines the GPU's neural network acceleration with the CPUs' memory storage and supply for embedding tables but may incur significant CPU-to-GPU transfer time. In contrast, the GPU-only mode utilizes High Bandwidth Memory (HBM) across multiple GPUs for storing embedding tables. However, this approach is expensive and presents scaling concerns. This paper introduces Hotline, a heterogeneous acceleration pipeline that addresses these concerns. Hotline develops a dataaware and model-aware scheduling pipeline by leveraging the insight that only a few embedding entries are frequently accessed (popular). This approach utilizes CPU main memory for non-popular embeddings and GPUs' HBM for popular embeddings. To achieve this, Hotline accelerator fragments a mini-batch into popular and non-popular micro-batches (μ-batches). It gathers the necessary working parameters for non-popular μ-batches from the CPU, while GPUs execute popular μ-batches. The hardware accelerator dynamically coordinates the execution of popular embeddings on GPUs and non-popular embeddings from the CPU's main memory. Real-world datasets and models confirm Hotline's effectiveness, reducing average end-to-end training time by 2.2× compared to Intel-optimized CPU-GPU DLRM baseline.

## 中文摘要

推荐模型依赖深度学习网络与大型嵌入表（embedding table），从而使相应过程成为计算密集且内存密集的过程。这些模型通常采用 CPU-GPU 混合（hybrid）配置或纯 GPU（GPU-only）配置进行训练。混合模式把 GPU 的神经网络加速能力与 CPU 对嵌入表的内存存储与供给结合起来，但可能引入可观的 CPU 到 GPU 传输时间。相比之下，纯 GPU 模式利用多块 GPU 上的高带宽内存（High Bandwidth Memory, HBM）来存储嵌入表。然而，这种方法成本高昂，并且在扩展性方面存在问题。本文提出 Hotline，一种异构加速流水线（heterogeneous acceleration pipeline），用以解决上述问题。Hotline 基于“只有少数嵌入条目会被频繁访问（即热门条目）”这一洞见，开发了一种数据感知（data-aware）且模型感知（model-aware）的调度流水线。该方法利用 CPU 主存存放非热门嵌入，利用 GPU 的 HBM 存放热门嵌入。为实现这一点，Hotline 加速器将一个小批量（mini-batch）切分为热门与非热门微批量（micro-batch，即 μ-batch）。它在 GPU 执行热门 μ-batch 的同时，从 CPU 汇集非热门 μ-batch 所需的工作参数。该硬件加速器动态地协调 GPU 上热门嵌入的执行与来自 CPU 主存的非热门嵌入的执行。真实数据集与模型验证了 Hotline 的有效性：与经 Intel 优化的 CPU-GPU DLRM 基线相比，它的平均端到端训练时间缩短了 2.2×。

## 英文关键词

Recommender Systems; Multi-Node Distributed Training; Accelerators

## 中文关键词

推荐系统；多节点分布式训练；加速器

[返回 Session 9A](index.md) · [ISCA 2024 主页](../index.md)
