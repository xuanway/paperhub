---
title: "Fractal: Joint Multi-Level Sparse Pattern Tuning of Accuracy and Performance for DNN Pruning"
description: "ASPLOS 2024 · Session 10C · Fractal：面向 DNN 剪枝的精度与性能联合多级稀疏模式调优"
tags:
  - "ASPLOS2024"
  - "Structural Pruning"
  - "Sparse Tensor Compiler"
  - "Sparse computation acceleration"
---

# Fractal: Joint Multi-Level Sparse Pattern Tuning of Accuracy and Performance for DNN Pruning

**中文标题：** Fractal：面向 DNN 剪枝的精度与性能联合多级稀疏模式调优

**所属 Session：** [Session 10C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yue Guan, Changming Yu, Yangjie Zhou, Jingwen Leng, Chao Li, Minyi Guo

**来源：** ASPLOS 2024 第 3 卷，pp. 416–430；[DOI](https://doi.org/10.1145/3620666.3651351)

## 英文摘要

Model pruning, which eliminates redundant parameters and reduces computational complexity, emerges as a viable strategy for efficient deep neural network (DNN) deployment. Owing to the irregular memory access and computation patterns in the sparse DNN models after pruning, existing arts have suggested various structured sparse patterns to enhance sparse DNN performance. In this work, we propose a unique perspective of understanding existing sparse pattern design as computation-skipping after tiling the tensor computation into multi-level hierarchies. This unified perspective opens up a new design space of multi-level sparse tiling to maximize the sparsity benefits of DNNs, as opposed to the single-level choice in current practices. We present Fractal, an auto-tuning system for sparse patterns that identifies the optimal multi-level sparse tiling pattern. We introduce PatternIR, a novel high-level intermediate representation (IR), to express a diverse range of multi-level sparse patterns. By leveraging insights from prior dense operator optimizations, we translate PatternIR into low-level compiler IRs, facilitating further operator optimization and code generation. Our evaluations demonstrate that Fractal yields substantial speedups of up to on average 3.16× on CUDA Core, 2.52× on TensorCore of GPUs compared to the state-of-art dense baseline under 75% sparsity while upholding minimal accuracy degradation compared to prior sparse operator libraries.

## 中文摘要

模型剪枝通过去除冗余参数并降低计算复杂度，成为高效部署深度神经网络（DNN）的可行策略。由于剪枝后的稀疏 DNN 模型存在不规则的内存访问与计算模式，已有工作提出了各种结构化稀疏模式以提升稀疏 DNN 性能。在本工作中，我们提出一种独特的视角，把现有的稀疏模式设计理解为将张量计算切分为多级层次结构之后的计算跳过。这一统一视角开辟了多级稀疏切块（multi-level sparse tiling）的新设计空间，以最大化 DNN 的稀疏收益，而当前实践只做单级选择。我们提出 Fractal，一个面向稀疏模式的自动调优系统，用于识别最优的多级稀疏切块模式。我们引入 PatternIR，一种新颖的高层中间表示（IR），用于表达多样化的多级稀疏模式。通过借鉴先前的稠密算子优化洞见，我们把 PatternIR 翻译为低层编译器 IR，从而便于进一步的算子优化与代码生成。评估表明，在 75% 稀疏度下，与最先进的稠密基线相比，Fractal 在 GPU 的 CUDA Core 上平均带来高达 3.16× 的加速，在 TensorCore 上带来 2.52× 的加速，同时相较先前的稀疏算子库仅保持极小的精度损失。

## 英文关键词

Structural Pruning ; Sparse Tensor Compiler ; Sparse computation acceleration ; Deep Learning

## 中文关键词

结构化剪枝；稀疏张量编译器；稀疏计算加速；深度学习模型剪枝

[返回 Session 10C](index.md) · [ASPLOS 2024 主页](../index.md)