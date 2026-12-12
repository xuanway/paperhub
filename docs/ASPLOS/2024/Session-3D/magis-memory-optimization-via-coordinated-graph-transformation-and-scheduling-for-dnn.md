---
title: "MAGIS: Memory Optimization via Coordinated Graph Transformation and Scheduling for DNN"
description: "ASPLOS 2024 · Session 3D · MAGIS：面向 DNN 的图变换与调度协同内存优化"
tags:
  - "ASPLOS2024"
  - "memory optimization"
  - "graph scheduling"
  - "graph transformation"
---

# MAGIS: Memory Optimization via Coordinated Graph Transformation and Scheduling for DNN

**中文标题：** MAGIS：面向 DNN 的图变换与调度协同内存优化

**所属 Session：** [Session 3D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Renze Chen, Zijian Ding, Size Zheng, Chengrui Zhang, Jingwen Leng, Xuanzhe Liu, Yun Liang

**来源：** ASPLOS 2024 第 3 卷，pp. 607–621；[DOI](https://doi.org/10.1145/3620666.3651330)

## 英文摘要

Recently, memory consumption of Deep Neural Network (DNN) rapidly increases, mainly due to long lifetimes and large shapes of tensors. Graph scheduling has emerged as an effective memory optimization technique, which determines the optimal execution, re-computation, swap-out, and swap-in timings for each operator/tensor. However, it often hurts performance significantly and can only manipulate tensors’ lifetimes but not shapes, limiting the optimization space. We find that graph transformation, which can change the tensor shapes and graph structure, creates a new tradeoff space between memory and performance. Nevertheless, graph transformation are applied separately so far, with primary focus on optimizing performance and not memory. In this paper, we propose MAGIS, a DNN memory optimization framework that coordinates graph transformation with graph scheduling. MAGIS uses a hierarchical tree to represent Fission Transformation (F-Trans), a type of transformation which can effectively reduce tensor shapes in a sub-graph. To keep the complexity low, we build a light-weight search space based on graph structure analysis. MAGIS decomposes graph scheduling into graph transformation and re-ordering and designs an incremental scheduling algorithm to alleviate the scheduling overhead after each graph transformation step to efficiently coordinate them. Experimental results show that compared to state-of-the-art works, MAGIS only uses 15%∼85% of their peak memory usage with the same latency1 constraint and obtains a better Pareto boundary in dual-objective optimization of memory and performance. Our code is now available at https://github.com/pku-liang/MAGIS.

## 中文摘要

近来，深度神经网络（DNN）的内存消耗迅速增长，主要归因于张量较长的生命周期与较大的形状。图调度已成为一种有效的内存优化技术，它为每个算子/张量决定最优的执行、重算、换出与换入时机。然而它往往会显著损害性能，并且只能操纵张量的生命周期而无法操纵其形状，限制了优化空间。我们发现，图变换能够改变张量形状与图结构，从而在内存与性能之间创造出新的权衡空间。然而迄今为止，图变换被单独应用，主要关注优化性能而非内存。在本文中，我们提出 MAGIS，一个将图变换与图调度协同起来的 DNN 内存优化框架。MAGIS 使用层次化树来表示分裂变换（Fission Transformation, F-Trans），这是一类能够有效减小子图中张量形状的变换。为保持较低复杂度，我们基于图结构分析构建了一个轻量级搜索空间。MAGIS 将图调度分解为图变换与重排序，并设计了一种增量调度算法，以缓解每次图变换步骤之后的调度开销，从而高效地协同二者。实验结果表明，与最先进的工作相比，在相同延迟约束下，MAGIS 仅使用其峰值内存用量的 15%∼85%，并在内存与性能的双目标优化中获得更好的帕累托边界。我们的代码现已在 https://github.com/pku-liang/MAGIS 提供。

## 英文关键词

memory optimization ; graph scheduling ; graph transformation ; tensor lifetime ; DNN compilation

## 中文关键词

内存优化；图调度；图变换；张量生命周期；DNN 编译

[返回 Session 3D](index.md) · [ASPLOS 2024 主页](../index.md)