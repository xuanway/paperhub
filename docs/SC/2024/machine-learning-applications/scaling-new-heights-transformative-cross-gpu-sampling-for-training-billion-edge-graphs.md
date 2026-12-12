---
title: "Scaling New Heights: Transformative Cross-GPU Sampling for Training Billion-Edge Graphs"
description: "SC 2024 · Machine Learning Applications · 迈向新高度：面向十亿边图训练的变革性跨 GPU 采样"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Artificial Intelligence/Machine Learning"
---

# Scaling New Heights: Transformative Cross-GPU Sampling for Training Billion-Edge Graphs

**中文标题：** 迈向新高度：面向十亿边图训练的变革性跨 GPU 采样

**所属 Session：** [Machine Learning Applications](index.md) · [SC 2024](../index.md)

**作者：** Yaqi Xia, Donglin Yang, Xiaobo Zhou, Dazhao Cheng

**来源：** SC 2024，pp. 791–805；[DOI](https://doi.org/10.1109/SC41406.2024.00056)

## 英文摘要

Efficient training of Graph Neural Networks (GNNs) on billion-edge graphs poses significant challenges due to memory constraints and data transfer bottlenecks, particularly affecting GPU-based sampling. Traditional methods either face severe CPU-GPU data transfer bottlenecks or encounter excessive data shuffling and synchronization overheads in multi-GPU setups. To overcome these challenges in GNN training on large-scale graphs, we introduce HyDRA, a pioneering framework that elevates mini-batch, sampling-based training. HyDRA innovates in multi-GPU memory sharing and multi-node feature retrieval, transforming cross-GPU sampling by seamlessly integrating sampling and data transfer into a single kernel operation. It develops a hybrid pointer-driven data placement technique to enhance neighbor retrieval efficiency, designs a targeted replication strategy for high-degree vertices to reduce communication overhead, and leverages dynamic cross-batch data orchestration with pipelining to minimize redundant data transfers. Evaluated on systems equipped with up to 64 A100 GPUs, HyDRA significantly outperforms current leading methods, achieving 1.4x to 5.3x faster training speeds compared to DSP and DGL-UVA and demonstrating up to a 42x improvement in multi-GPU scalability. HyDRA sets a new benchmark for high-performance GNN training at large scales.

## 中文摘要

在十亿边规模的图上高效训练图神经网络（GNN）面临着内存约束与数据传输瓶颈的重大挑战，尤其会影响基于 GPU 的采样。传统方法要么遭遇严重的 CPU-GPU 数据传输瓶颈，要么在多 GPU 环境下遇到过多的数据混洗与同步开销。为克服大规模图上 GNN 训练中的这些挑战，我们提出了 HyDRA，一个开创性的框架，将小批次、基于采样的训练提升到新的高度。HyDRA 在多 GPU 内存共享与多节点特征检索方面进行了创新，通过将采样与数据传输无缝集成到单个 kernel 操作中，变革了跨 GPU 采样。它提出了一种混合指针驱动的数据放置技术以提升邻居检索效率，针对高度顶点设计了定向复制策略以降低通信开销，并利用带流水线的动态跨批次数据编排来最小化冗余数据传输。在配备多达 64 块 A100 GPU 的系统上进行评估，HyDRA 显著优于当前领先方法，相比 DSP 和 DGL-UVA 取得了 1.4× 至 5.3× 的训练加速，并展现出高达 42× 的多 GPU 可扩展性提升。HyDRA 为大规模高性能 GNN 训练树立了新的基准。

## 中文关键词

图神经网络训练；跨 GPU 采样；多 GPU 内存共享；混合指针数据放置；流水线数据编排

[返回 Machine Learning Applications](index.md) · [SC 2024 主页](../index.md)
