---
title: "Felix: Optimizing Tensor Programs with Gradient Descent"
description: "ASPLOS 2024 · Session 6C · Felix：利用梯度下降优化张量程序"
tags:
  - "ASPLOS2024"
  - "tensor programs"
  - "compiler optimization"
  - "gradient descent"
---

# Felix: Optimizing Tensor Programs with Gradient Descent

**中文标题：** Felix：利用梯度下降优化张量程序

**所属 Session：** [Session 6C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yifan Zhao, Hashim Sharif, Vikram Adve, Sasa Misailovic

**来源：** ASPLOS 2024 第 3 卷，pp. 367–381；[DOI](https://doi.org/10.1145/3620666.3651348)

## 英文摘要

Obtaining high-performance implementations of tensor programs such as deep neural networks on a wide range of hardware remains a challenging task. Search-based tensor program optimizers can automatically find high-performance programs on a given hardware platform, but the search process in existing tools suffer from low efficiency, requiring hours or days of time to discover good programs due to the size of the search space. We present Felix, a novel gradient-based compiler optimization framework for tensor-based programs. Felix creates a differentiable space of tensor programs that is amenable to search by gradient descent. Felix applies continuous relaxation on the space of programs and creates differentiable estimator of program latency, allowing efficient search of program candidates using gradient descent, in contrast to conventional approaches that search over a non-differentiable objective function over a discrete search space. We perform an extensive evaluation on six deep neural networks for vision and natural language processing tasks on three GPU-based platforms. Our experiments show that Felix surpasses the performance of off-the-shelf inference frameworks – PyTorch, Tensorflow, and TensorRT – within 7 minutes of search time on average. Felix also finds optimized programs significantly faster than TVM Ansor, a state-of-the-art search-based optimizer for tensor programs.

## 中文摘要

在多种硬件上获得张量程序（如深度神经网络）的高性能实现仍是一项具有挑战性的任务。基于搜索的张量程序优化器可以在给定硬件平台上自动找到高性能程序，但由于搜索空间巨大，现有工具的搜索过程效率低下，需要数小时乃至数天才能找到好的程序。我们提出 Felix，一个新颖的面向张量程序的基于梯度的编译器优化框架。Felix 构建了一个可微的张量程序空间，适合用梯度下降进行搜索。Felix 对程序空间施加连续松弛，并构建程序延迟的可微估计量，从而能够用梯度下降高效搜索候选程序，这与在离散搜索空间上对不可微目标函数进行搜索的传统方法形成对比。我们在三个基于 GPU 的平台上对六个用于视觉与自然语言处理任务的深度神经网络进行了广泛评估。实验表明，Felix 在平均 7 分钟的搜索时间内即超越了现成推理框架——PyTorch、Tensorflow 与 TensorRT——的性能。Felix 找到优化程序的速度也显著快于 TVM Ansor，后者是当前最先进的基于搜索的张量程序优化器。

## 英文关键词

tensor programs ; compiler optimization ; gradient descent ; differentiable search space ; program latency

## 中文关键词

张量程序；编译器优化；梯度下降；可微搜索空间；程序延迟

[返回 Session 6C](index.md) · [ASPLOS 2024 主页](../index.md)