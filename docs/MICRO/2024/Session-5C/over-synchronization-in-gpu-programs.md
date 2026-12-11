---
title: "Over-Synchronization in GPU Programs"
description: "MICRO 2024 · Session 5C · GPU 程序中的过度同步问题"
tags:
  - "MICRO2024"
  - "GPU"
  - "Synchronization"
  - "Performance Bugs"
---

# Over-Synchronization in GPU Programs

**中文标题：** GPU 程序中的过度同步问题

**所属 Session：** [Session 5C](index.md) · [MICRO 2024](../index.md)

**作者：** Ajay Nayak, Arkaprava Basu

**来源：** MICRO 2024，pp. 795–809；[DOI](https://doi.org/10.1109/MICRO61859.2024.00064)

## 英文摘要

The performance of GPU (Graphics Processing Unit)-accelerated functions affects a large spectrum of modern software. Efficiently synchronizing across thousands of concurrent threads is critical to the performance of GPU programs. GPU vendors have introduced advanced programming constructs, e.g., scopes, for efficiently synchronizing within a chosen subset of threads. However, programmers must explicitly employ them, where applicable, to benefit from such features. We demonstrate how GPU programs can leave performance on the table by failing to fully harness advanced synchronization features in modern GPUs – leading to over-synchronization. We discover three different variants of over-synchronization observed in real-world applications. We then build a tool, ScopeAdvice, to find cases of over-synchronization in CUDA programs. Avoiding reported over-synchronization improves the performance of several GPU applications by up to 55%.

## 中文摘要

GPU（图形处理器）加速函数的性能影响着现代软件的众多方面。在成千上万个并发线程之间高效同步，对 GPU 程序的性能至关重要。GPU 厂商已引入高级编程构造（例如作用域，scope），用于在选定的线程子集内高效同步。然而，程序员必须在适用之处显式使用这些构造，才能受益于此类特性。我们展示了 GPU 程序若未能充分利用现代 GPU 的高级同步特性，会在性能上留有余地——即导致过度同步（over-synchronization）。我们发现在真实应用中观察到三种不同的过度同步变体。随后我们构建了工具 ScopeAdvice，用于在 CUDA 程序中找出过度同步的情形。避免报告出的过度同步，可使若干 GPU 应用的性能提升最高 55%。

## 英文关键词

GPU; synchronization; performance bugs

## 中文关键词

GPU；同步；性能缺陷

## 代码与研究制品

- 工具制品归档：[https://doi.org/10.5281/zenodo.13743937](https://doi.org/10.5281/zenodo.13743937)（含 ScopeAdvice 源码与预编译基准二进制）

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5C](index.md) · [MICRO 2024 主页](../index.md)
