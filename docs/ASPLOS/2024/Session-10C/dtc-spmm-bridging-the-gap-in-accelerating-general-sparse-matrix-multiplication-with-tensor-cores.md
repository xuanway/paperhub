---
title: "DTC-SpMM: Bridging the Gap in Accelerating General Sparse Matrix Multiplication with Tensor Cores"
description: "ASPLOS 2024 · Session 10C · DTC-SpMM：弥合用 Tensor Core 加速通用稀疏矩阵乘法中的差距"
tags:
  - "ASPLOS2024"
  - "Sparse Matrix-Matrix Multiplication"
  - "SpMM"
  - "unstructured sparsity"
---

# DTC-SpMM: Bridging the Gap in Accelerating General Sparse Matrix Multiplication with Tensor Cores

**中文标题：** DTC-SpMM：弥合用 Tensor Core 加速通用稀疏矩阵乘法中的差距

**所属 Session：** [Session 10C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ruibo Fan, Wei Wang, Xiaowen Chu

**来源：** ASPLOS 2024 第 3 卷，pp. 253–267；[DOI](https://doi.org/10.1145/3620666.3651378)

## 英文摘要

Sparse Matrix-Matrix Multiplication (SpMM) is a building-block operation in scientific computing and machine learning applications. Recent advancements in hardware, notably Tensor Cores (TCs), have created promising opportunities for accelerating SpMM. However, harnessing these hardware accelerators to speed up general SpMM necessitates considerable effort. In this paper, we undertake a comprehensive analysis of the state-of-the-art techniques for accelerating TC-based SpMM and identify crucial performance gaps. Drawing upon these insights, we propose DTC-SpMM, a novel approach with systematic optimizations tailored for accelerating general SpMM on TCs. DTC-SpMM encapsulates diverse aspects, including efficient compression formats, reordering methods, and runtime pipeline optimizations. Our extensive experiments on modern GPUs with a diverse range of benchmark matrices demonstrate remarkable performance improvements in SpMM acceleration by TCs in conjunction with our proposed optimizations. The case study also shows that DTC-SpMM speeds up end-to-end GNN training by up to 1.91× against popular GNN frameworks.

## 中文摘要

稀疏矩阵—矩阵乘法（SpMM）是科学计算与机器学习应用中的基础构建操作。硬件方面尤其是 Tensor Core（TC）的最新进展，为加速 SpMM 创造了可期的机会。然而，利用这些硬件加速器来加速通用 SpMM 仍需付出相当大的努力。本文对加速基于 TC 的 SpMM 的最先进技术进行了全面分析，并识别出关键的性能差距。基于这些洞见，我们提出 DTC-SpMM，一种新颖的方法，其系统化优化专为在 TC 上加速通用 SpMM 而设计。DTC-SpMM 涵盖多个方面，包括高效的压缩格式、重排序方法以及运行时流水线优化。我们在现代 GPU 上使用多种基准矩阵进行了大量实验，结果表明，将 TC 与我们所提出的优化相结合，在 SpMM 加速上取得了显著的性能提升。案例研究还表明，DTC-SpMM 相较流行的 GNN 框架将端到端 GNN 训练加速多达 1.91×。

## 英文关键词

Sparse Matrix-Matrix Multiplication ; SpMM ; unstructured sparsity ; GPU ; Tensor Core

## 中文关键词

稀疏矩阵—矩阵乘法；SpMM；非结构化稀疏；GPU；Tensor Core

[返回 Session 10C](index.md) · [ASPLOS 2024 主页](../index.md)