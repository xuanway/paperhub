---
title: "HiRace: Accurate and Fast Data-Race Checking for GPU Programs"
description: "SC 2024 · Parallel Program Analysis and Code Optimization · HiRace：面向 GPU 程序的准确且快速的数据竞争检测"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Heterogeneous Computing"
---

# HiRace: Accurate and Fast Data-Race Checking for GPU Programs

**中文标题：** HiRace：面向 GPU 程序的准确且快速的数据竞争检测

**所属 Session：** [Parallel Program Analysis and Code Optimization](index.md) · [SC 2024](../index.md)

**作者：** John Jacobson, Martin Burtscher, Ganesh Gopalakrishnan

**来源：** SC 2024，pp. 558–571；[DOI](https://doi.org/10.1109/SC41406.2024.00042)

## 英文摘要

Data races are egregious concurrency bugs that are especially problematic in performance-oriented GPU codes where large thread counts and multiple shared memory regions tend to exacerbate them. In this work, we present a new dynamic data-race checker called HiRace, whose key novelty is an innovative state machine designed to capitalize on the bulk-synchronous hierarchical GPU programming model. This state machine condenses an arbitrarily long access history into a constant-size state. We evaluate HiRace on a large, calibrated data-race benchmark suite. In over 3,500 studied executions of 580 CUDA kernels, 346 of which contain data races, we found HiRace to detect races missed by other tools without raising false alarms and to be more than 10 times faster on average than the current state of the art with half the memory overhead.

## 中文摘要

数据竞争是极其严重的并发缺陷，在面向性能的 GPU 代码中尤为突出，因为大量线程和多个共享内存区域往往会加剧这些问题。在本工作中，我们提出一种新的动态数据竞争检测器 HiRace，其关键创新是一个创新性的状态机，旨在利用块同步的层次化 GPU 编程模型。该状态机将任意长的访问历史压缩为固定大小的状态。我们在一套大型且经过校准的数据竞争基准测试集上评估 HiRace。在 580 个 CUDA 内核（其中 346 个包含数据竞争）的 3500 多次执行研究中，我们发现 HiRace 能够检测出其他工具所漏检的竞争，且不产生误报，平均而言比当前最先进技术快 10 倍以上，而内存开销仅为其一半。

## 英文关键词

GPU Programming; Parallelism; Debugging; Data-Race Detection

## 中文关键词

GPU 编程；并行性；调试；数据竞争检测

[返回 Parallel Program Analysis and Code Optimization](index.md) · [SC 2024 主页](../index.md)
