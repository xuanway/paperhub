---
title: "Optimizing Deep Learning Inference via Global Analysis and Tensor Expressions"
description: "ASPLOS 2024 · Session 6C · 通过全局分析与张量表达式优化深度学习推理"
tags:
  - "ASPLOS2024"
  - "Deep Neural Network"
  - "Compiler Optimization"
  - "Tensor Expression"
---

# Optimizing Deep Learning Inference via Global Analysis and Tensor Expressions

**中文标题：** 通过全局分析与张量表达式优化深度学习推理

**所属 Session：** [Session 6C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Chunwei Xia, Jiacheng Zhao, Qianqi Sun, Zheng Wang, Yuan Wen, Teng Yu, Xiaobing Feng, Huimin Cui

**来源：** ASPLOS 2024 第 1 卷，pp. 286–301；[DOI](https://doi.org/10.1145/3617232.3624858)

## 英文摘要

Optimizing deep neural network (DNN) execution is important but becomes increasingly difficult as DNN complexity grows. Existing DNN compilers cannot effectively exploit optimization opportunities across operator boundaries, leaving room for improvement. To address this challenge, we present Souffle, an open-source compiler that optimizes DNN inference across operator boundaries. Souffle creates a global tensor dependency graph using tensor expressions, traces data flow and tensor information, and partitions the computation graph into subprograms based on dataflow analysis and resource constraints. Within a subprogram, Souffle performs local optimization via semantic-preserving transformations, finds an optimized program schedule, and improves instruction-level parallelism and data reuse. We evaluated Souffle using six representative DNN models on an NVIDIA A100 GPU. Experimental results show that Souffle consistently outperforms six state-of-the-art DNN optimizers by delivering a geometric mean speedup of up to 3.7× over TensorRT and 7.8× over Tensorflow XLA.

## 中文摘要

优化深度神经网络（DNN）的执行很重要，但随着 DNN 复杂度的增长，这变得越来越困难。现有 DNN 编译器无法有效利用跨算子边界的优化机会，仍有改进空间。为应对这一挑战，我们提出 Souffle，一个开源编译器，可跨算子边界优化 DNN 推理。Souffle 使用张量表达式创建全局张量依赖图，追踪数据流与张量信息，并基于数据流分析与资源约束将计算图划分为子程序。在子程序内部，Souffle 通过保持语义的变换进行局部优化，找到优化的程序调度，并提升指令级并行与数据复用。我们在 NVIDIA A100 GPU 上使用六个代表性 DNN 模型评估了 Souffle。实验结果表明，Souffle 始终优于六种最先进的 DNN 优化器，相较 TensorRT 与 Tensorflow XLA 分别带来最高 3.7× 与 7.8× 的几何平均加速。

## 英文关键词

Deep Neural Network ; Compiler Optimization ; Tensor Expression ; GPU

## 中文关键词

深度神经网络；编译器优化；张量表达式；GPU

[返回 Session 6C](index.md) · [ASPLOS 2024 主页](../index.md)