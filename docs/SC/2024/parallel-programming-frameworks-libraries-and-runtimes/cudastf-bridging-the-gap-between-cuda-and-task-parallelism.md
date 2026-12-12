---
title: "CUDASTF: Bridging the Gap Between CUDA and Task Parallelism"
description: "SC 2024 · Parallel Programming Frameworks, Libraries and Runtimes · CUDASTF：弥合 CUDA 与任务并行之间的鸿沟"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Heterogeneous Computing"
  - "Programming Frameworks and System Software"
---

# CUDASTF: Bridging the Gap Between CUDA and Task Parallelism

**中文标题：** CUDASTF：弥合 CUDA 与任务并行之间的鸿沟

**所属 Session：** [Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024](../index.md)

**作者：** Cédric Augonnet, Andrei Alexandrescu, Albert Sidelnik, Michael Garland

**来源：** SC 2024，pp. 672–688；[DOI](https://doi.org/10.1109/SC41406.2024.00049)

## 英文摘要

Organizing computation as asynchronous tasks with data-driven dependencies is a simple and efficient model for single- and multi-GPU programs. Sequential Task Flow (STF) is such a model that derives task graphs from data dependencies. We propose CUDASTF, a C++ library that implements STF over CUDA APIs, fostering easy creation of scalable and composable algorithms. Users may easily elect to use CUDA Graphs instead of streams, which improves performance of small kernels. Structured kernels are automatically spread over multiple devices and can exercise fine-grained affinity control. Implementationwise, CUDASTF makes a compelling argument for an event-based approach to asynchronous parallel libraries. We obtain up to a 1.8x improvement over the cuSolverMg library on Cholesky decomposition. On a small weather simulation task we demonstrate near-optimal scalability of our multi-GPU kernels; also, on a single GPU, CUDA Graphs improve performance by up to 30%. Finally, we were able to author the first implementation of the CKKS fully homomorphic encryption scheme over multiple devices.

## 中文摘要

将计算组织为具有数据驱动依赖关系的异步任务，是单 GPU 与多 GPU 程序中一种简单而高效的模型。顺序任务流（STF）正是这样一种从数据依赖推导任务图的模型。我们提出 CUDASTF，一个在 CUDA API 之上实现 STF 的 C++ 库，有助于便捷地创建可扩展、可组合的算法。用户可以轻松选择使用 CUDA Graphs 而非流，从而提升小内核的性能。结构化内核会被自动分布到多个设备上，并能够实施细粒度的亲和性控制。在实现层面，CUDASTF 为异步并行库采用基于事件的方法提供了有力论据。在 Cholesky 分解上，我们相较 cuSolverMg 库最高取得 1.8 倍提升。在一个小型天气模拟任务上，我们展示了多 GPU 内核接近最优的可扩展性；此外，在单 GPU 上，CUDA Graphs 将性能最高提升 30%。最后，我们得以编写出首个在多设备上实现的 CKKS 全同态加密方案。

## 中文关键词

任务并行；数据依赖；CUDA Graphs；多 GPU 编程；全同态加密

[返回 Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024 主页](../index.md)
