---
title: "A Conflict-aware Divide-and-Conquer Algorithm for Symmetric Sparse Matrix-Vector Multiplication"
description: "SC 2024 · Sparse Matrix Computations · 一种面向对称稀疏矩阵-向量乘法的冲突感知分治算法"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Graph Algorithms"
---

# A Conflict-aware Divide-and-Conquer Algorithm for Symmetric Sparse Matrix-Vector Multiplication

**中文标题：** 一种面向对称稀疏矩阵-向量乘法的冲突感知分治算法

**所属 Session：** [Sparse Matrix Computations](index.md) · [SC 2024](../index.md)

**作者：** Haozhong Qiu, Chuanfu Xu, Jianbin Fang, Jian Zhang, Liang Deng, Yue Ding, Qingsong Wang, Shizhao Chen, Yonggang Che, Jie Liu

**来源：** SC 2024，pp. 761–775；[DOI](https://doi.org/10.1109/SC41406.2024.00054)

## 英文摘要

Exploiting matrix symmetry to halve memory footprint offers an opportunity for accelerating memory-bound computations like Sparse Matrix-Vector Multiplication (SpMV). However, symmetric SpMV incurs data conflicts when concurrently writing the output vector. Previous approaches fail to address this issue efficiently. This paper proposes DCS-SpMV, a Divide-and-Conquer (DC) algorithm for efficient Symmetric SpMV. The key idea is to recursively divide the matrix-induced conflict graph into independent subgraphs for parallel execution, and construct separate subgraphs to avoid data conflicts. Our DC algorithm transforms the input matrix into a low-conflict part and a high-conflict part, which motivates us to design a conflict-aware hybrid solution that executes these two parts using DCS-SpMV and traditional SpMV respectively. We develop a machine learning model to predict an optimal hybrid implementation for a given matrix and architecture. We evaluate our work on both X86 and ARM CPUs, demonstrating significant performance improvement over the state-of-the-art.

## 中文摘要

利用矩阵对称性将内存占用减半，为加速诸如稀疏矩阵-向量乘法（SpMV）这类内存受限计算提供了机会。然而，对称 SpMV 在并发写输出向量时会产生数据冲突。已有方法未能有效解决这一问题。本文提出 DCS-SpMV，一种用于高效对称 SpMV 的分治（DC）算法。其核心思想是递归地将矩阵诱导的冲突图划分为相互独立的子图以并行执行，并构造相互独立的子图以避免数据冲突。我们的 DC 算法将输入矩阵转换为低冲突部分和高冲突部分，这促使我们设计一种冲突感知的混合方案，分别使用 DCS-SpMV 和传统 SpMV 执行这两部分。我们开发了一个机器学习模型，为给定矩阵与体系结构预测最优的混合实现。我们在 X86 与 ARM CPU 上评估了本工作，相较最先进方法展示了显著的性能提升。

## 中文关键词

稀疏矩阵-向量乘法；对称矩阵；冲突图划分；分治算法；机器学习预测

[返回 Sparse Matrix Computations](index.md) · [SC 2024 主页](../index.md)
