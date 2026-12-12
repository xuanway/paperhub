---
title: "Optimizing Dynamic-Shape Neural Networks on Accelerators via On-the-Fly Micro-Kernel Polymerization"
description: "ASPLOS 2024 · Session 10C · 通过即时微内核聚合在加速器上优化动态形状神经网络"
tags:
  - "ASPLOS2024"
  - "Tensor Compilers"
  - "Deep Learning"
---

# Optimizing Dynamic-Shape Neural Networks on Accelerators via On-the-Fly Micro-Kernel Polymerization

**中文标题：** 通过即时微内核聚合在加速器上优化动态形状神经网络

**所属 Session：** [Session 10C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Feng Yu, Guangli Li, Jiacheng Zhao, Huimin Cui, Xiaobing Feng, Jingling Xue

**来源：** ASPLOS 2024 第 2 卷，pp. 797–812；[DOI](https://doi.org/10.1145/3620665.3640390)

## 英文摘要

In recent times, dynamic-shape neural networks have gained widespread usage in intelligent applications to address complex tasks, introducing challenges in optimizing tensor programs due to their dynamic nature. As the operators’ shapes are determined at runtime in dynamic scenarios, the compilation process becomes expensive, limiting the practicality of existing static-shape tensor compilers. To address the need for effective and efficient optimization of dynamic-shape neural networks, this paper introduces MikPoly, a novel dynamic-shape tensor compiler based on micro-kernel polymerization. MikPoly employs a two-stage optimization approach, dynamically combining multiple statically generated micro-kernels using a lightweight cost model based on the shape of a tensor operator known at runtime. We evaluate the effectiveness of MikPoly by employing popular dynamic-shape operators and neural networks on two representative accelerators, namely GPU Tensor Cores and Ascend NPUs. Our experimental results demonstrate that MikPoly effectively optimizes dynamic-shape workloads, yielding an average performance improvement of 1.49× over state-of-the-art vendor libraries.

## 中文摘要

近来，动态形状神经网络在智能应用中被广泛用于处理复杂任务，而其动态特性给张量程序的优化带来了挑战。在动态场景下，算子的形状在运行时才确定，因此编译过程代价高昂，限制了现有静态形状张量编译器的实用性。为满足对动态形状神经网络高效能优化的需求，本文引入 MikPoly，一种基于微内核聚合（micro-kernel polymerization）的新型动态形状张量编译器。MikPoly 采用两阶段优化方法，依据运行时已知的张量算子形状，使用轻量级代价模型动态地组合多个静态生成的微内核。我们通过在两个具有代表性的加速器（即 GPU Tensor Core 与 Ascend NPU）上使用流行的动态形状算子与神经网络，评估了 MikPoly 的有效性。实验结果表明，MikPoly 能有效优化动态形状工作负载，相较最先进的厂商库平均带来 1.49× 的性能提升。

## 英文关键词

Tensor Compilers ; Deep Learning

## 中文关键词

张量编译器；深度学习

[返回 Session 10C](index.md) · [ASPLOS 2024 主页](../index.md)