---
title: "GMLake: Efficient and Transparent GPU Memory Defragmentation for Large-scale DNN Training with Virtual Memory Stitching"
description: "ASPLOS 2024 · Session 8B · GMLake：基于虚拟内存拼接的大规模 DNN 训练高效透明 GPU 内存碎片整理"
tags:
  - "ASPLOS2024"
  - "Memory Defragmentation"
  - "GPU"
  - "Deep Learning"
---

# GMLake: Efficient and Transparent GPU Memory Defragmentation for Large-scale DNN Training with Virtual Memory Stitching

**中文标题：** GMLake：基于虚拟内存拼接的大规模 DNN 训练高效透明 GPU 内存碎片整理

**所属 Session：** [Session 8B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Cong Guo, Rui Zhang, Jiale Xu, Jingwen Leng, Zihan Liu, Ziyu Huang, Minyi Guo, Hao Wu, Shouren Zhao, Junping Zhao, Ke Zhang

**来源：** ASPLOS 2024 第 2 卷，pp. 450–466；[DOI](https://doi.org/10.1145/3620665.3640423)

## 英文摘要

Large-scale deep neural networks (DNNs), such as large language models (LLMs), have revolutionized the artificial intelligence (AI) field and become increasingly popular. However, training or fine-tuning such models requires substantial computational power and resources, where the memory capacity of a single acceleration device like a GPU is one of the most important bottlenecks. Owing to the prohibitively large overhead (e.g., 10×) of GPUs’ native memory allocator, DNN frameworks like PyTorch and TensorFlow adopt a caching allocator that maintains a memory pool with a splitting mechanism for fast memory (de)allocation. Unfortunately, the caching allocator’s efficiency degrades quickly for popular memory reduction techniques such as recomputation, offloading, distributed training, and low-rank adaptation. The primary reason is that those memory reduction techniques introduce frequent and irregular memory (de)allocation requests, leading to severe fragmentation problems for the splitting-based caching allocator. To mitigate this fragmentation problem, we propose a novel memory allocation framework based on low-level GPU virtual memory management called GPU memory lake (GMLake). GMLake employs a novel virtual memory stitching (VMS) mechanism, which can fuse or combine non-contiguous memory blocks with a virtual memory address mapping. GMLake can reduce average of 9.2 GB (up to 25 GB) GPU memory usage and 15% (up to 33% ) fragmentation among eight LLM models on GPU A100 with 80 GB memory. GMLake is completely transparent to the DNN models and memory reduction techniques and ensures the seamless execution of resource-intensive deep-learning tasks. We have open-sourced GMLake at https://github.com/intelligent-machine-learning/glake/tree/main/GMLake.

## 中文摘要

大规模深度神经网络（DNN），如大语言模型（LLM），已经彻底改变了人工智能（AI）领域并日益流行。然而，训练或微调此类模型需要大量的算力与资源，其中单个加速设备（如 GPU）的内存容量是最重要的瓶颈之一。由于 GPU 原生内存分配器开销高得惊人（例如 10×），PyTorch 和 TensorFlow 等 DNN 框架采用缓存分配器，通过分裂（splitting）机制维护内存池以实现快速的内存（解）分配。不幸的是，对于重计算（recomputation）、卸载（offloading）、分布式训练和低秩适配等流行的内存缩减技术，缓存分配器的效率会迅速下降。主要原因是这些内存缩减技术引入了频繁且不规则的内存（解）分配请求，导致基于分裂的缓存分配器出现严重的碎片问题。为缓解这一碎片问题，我们提出一种基于底层 GPU 虚拟内存管理的新型内存分配框架，称为 GPU memory lake（GMLake）。GMLake 采用一种新颖的虚拟内存拼接（VMS）机制，可通过虚拟内存地址映射融合或组合非连续的内存块。在具有 80 GB 内存的 GPU A100 上，GMLake 在八个 LLM 模型中平均减少 9.2 GB（最高 25 GB）的 GPU 内存使用以及 15%（最高 33%）的碎片。GMLake 对 DNN 模型和内存缩减技术完全透明，并确保资源密集型深度学习任务的无缝执行。我们已在 https://github.com/intelligent-machine-learning/glake/tree/main/GMLake 开源 GMLake。

## 英文关键词

Memory Defragmentation ; GPU ; Deep Learning ; Virtual Memory Stitching

## 中文关键词

内存碎片整理；GPU；深度学习；虚拟内存拼接

[返回 Session 8B](index.md) · [ASPLOS 2024 主页](../index.md)