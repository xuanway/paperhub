---
title: "SoD2: Statically Optimizing Dynamic Deep Neural Network Execution"
description: "ASPLOS 2024 · Session 10C · SoD2：静态优化动态深度神经网络执行"
tags:
  - "ASPLOS2024"
  - "dynamic DNNs"
  - "malloc optimization"
  - "rank and dimension propagation"
---

# SoD2: Statically Optimizing Dynamic Deep Neural Network Execution

**中文标题：** SoD2：静态优化动态深度神经网络执行

**所属 Session：** [Session 10C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Wei Niu, Gagan Agrawal, Bin Ren

**来源：** ASPLOS 2024 第 1 卷，pp. 386–400；[DOI](https://doi.org/10.1145/3617232.3624869)

## 英文摘要

Though many compilation and runtime systems have been developed for DNNs in recent years, the focus has largely been on static DNNs. Dynamic DNNs, where tensor shapes and sizes and even the set of operators used are dependent upon the input and/or execution, are becoming common. This paper presents SoD2, a comprehensive framework for optimizing Dynamic DNNs. The basis of our approach is a classification of common operators that form DNNs, and the use of this classification towards a Rank and Dimension Propagation (RDP) method. This framework statically determines the shapes of operators as known constants, symbolic constants, or operations on these. Next, using RDP we enable a series of optimizations, like fused code generation, execution (order) planning, and even runtime memory allocation plan generation. By evaluating the framework on 10 emerging Dynamic DNNs and comparing it against several existing systems, we demonstrate both reductions in execution latency and memory requirements, with RDP-enabled key optimizations responsible for much of the gains. Our evaluation results show that SoD2 runs up to 3.9× faster than these systems while saving up to 88% peak memory consumption.

## 中文摘要

尽管近年来已为 DNN 开发了许多编译与运行时系统，但关注点主要集中在静态 DNN 上。动态 DNN 正变得普遍，其中张量的形状与大小乃至所使用的算子集合都依赖于输入和/或执行过程。本文提出 SoD2，一个用于优化动态 DNN 的全面框架。我们方法的基础是对构成 DNN 的常见算子进行分类，并将该分类用于一种秩与维度传播（Rank and Dimension Propagation，RDP）方法。该框架静态地把算子的形状确定为已知常量、符号常量或对这些量的运算。接下来，利用 RDP，我们启用了一系列优化，如融合代码生成、执行（顺序）规划，乃至运行时内存分配计划的生成。通过在 10 个新兴动态 DNN 上评估该框架并与若干现有系统比较，我们展示了执行延迟与内存需求的降低，其中由 RDP 支持的关键优化贡献了大部分收益。评估结果表明，SoD2 相较这些系统运行速度最高快 3.9×，同时峰值内存消耗最多节省 88%。

## 英文关键词

dynamic DNNs ; malloc optimization ; rank and dimension propagation ; execution planning ; code generation

## 中文关键词

动态 DNN；内存分配优化；秩与维度传播；执行计划；代码生成

[返回 Session 10C](index.md) · [ASPLOS 2024 主页](../index.md)