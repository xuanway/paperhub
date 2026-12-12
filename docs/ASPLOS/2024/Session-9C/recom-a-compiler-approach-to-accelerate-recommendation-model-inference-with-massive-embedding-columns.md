---
title: "RECom: A Compiler Approach to Accelerate Recommendation Model Inference with Massive Embedding Columns"
description: "ASPLOS 2024 · Session 9C · RECom：加速大规模嵌入列推荐模型推理的编译器方法"
tags:
  - "ASPLOS2024"
  - "embedding columns"
  - "recommendation models"
  - "ML compiler"
---

# RECom: A Compiler Approach to Accelerate Recommendation Model Inference with Massive Embedding Columns

**中文标题：** RECom：加速大规模嵌入列推荐模型推理的编译器方法

**所属 Session：** [Session 9C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zaifeng Pan, Zhen Zheng, Feng Zhang, Ruofan Wu, Hao Liang, Dalin Wang, Xiafei Qiu, Junjie Bai, Wei Lin, Xiaoyong Du

**来源：** ASPLOS 2024 第 4 卷，pp. 268–286；[DOI](https://doi.org/10.1145/3623278.3624761)

## 英文摘要

Embedding columns are important for deep recommendation models to achieve high accuracy, but they can be very time-consuming during inference. Machine learning (ML) compilers are used broadly in real businesses to optimize ML models automatically. Unfortunately, no existing work uses compilers to automatically accelerate the heavy embedding column computations during recommendation model inferences. To fill this gap, we propose RECom, the first ML compiler that aims at optimizing the massive embedding columns in recommendation models on the GPU. RECom addresses three major challenges. First, generating an efficient schedule on the GPU for the massive operators within embedding columns is difficult. Existing solutions usually lead to numerous small kernels and also lack inter-subgraph parallelism. We adopt a novel codegen strategy that fuses massive embedding columns into a single kernel and maps each column into a separate thread block on the GPU. Second, the complex shape computations under dynamic shape scenarios impede further graph optimizations. We develop a symbolic expression-based module to reconstruct all shape computations. Third, ML frameworks inevitably introduce redundant computations due to robustness considerations. We develop a subgraph optimization module that performs graph-level simplifications based on the entire embedding column context. Experiments on both in-house and open-source models show that RECom can achieve 6.61× and 1.91× over state-of-the-art baselines in terms of end-to-end inference latency and throughput, respectively. RECom’s source code is publicly available at https://github.com/AlibabaResearch/recom.

## 中文摘要

嵌入列对于深度推荐模型达到高精度很重要，但它们在推理期间可能非常耗时。机器学习（ML）编译器在真实业务中被广泛用于自动优化 ML 模型。遗憾的是，尚无工作使用编译器来自动加速推荐模型推理期间繁重的嵌入列计算。为填补这一空白，我们提出 RECom，首个旨在 GPU 上优化推荐模型中大规模嵌入列的 ML 编译器。RECom 应对三个主要挑战。第一，为嵌入列内的大量算子生成高效的 GPU 调度很困难。现有解决方案通常导致大量小内核，并且缺乏子图间并行性。我们采用一种新的代码生成策略，将大量嵌入列融合为单个内核，并将每一列映射到 GPU 上独立的线程块。第二，动态形状场景下复杂的形状计算阻碍了进一步的图优化。我们开发了一个基于符号表达式的模块来重建所有形状计算。第三，ML 框架由于健壮性考虑不可避免地引入冗余计算。我们开发了一个子图优化模块，基于整个嵌入列上下文执行图级简化。在自研和开源模型上的实验表明，RECom 在端到端推理延迟和吞吐方面分别比最先进的基线实现 6.61× 和 1.91× 的提升。RECom 的源代码公开在 https://github.com/AlibabaResearch/recom。

## 英文关键词

embedding columns ; recommendation models ; ML compiler ; operator fusion ; symbolic shape computation

## 中文关键词

嵌入列；推荐模型；机器学习编译器；算子融合；符号形状计算

[返回 Session 9C](index.md) · [ASPLOS 2024 主页](../index.md)