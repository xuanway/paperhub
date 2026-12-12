---
title: "A Scalable Algorithm for Active Learning"
description: "SC 2024 · Machine Learning Applications · 一种可扩展的主动学习算法"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Artificial Intelligence/Machine Learning"
---

# A Scalable Algorithm for Active Learning

**中文标题：** 一种可扩展的主动学习算法

**所属 Session：** [Machine Learning Applications](index.md) · [SC 2024](../index.md)

**作者：** Youguang Chen, Zheyu Wen, George Biros

**来源：** SC 2024，pp. 806–822；[DOI](https://doi.org/10.1109/SC41406.2024.00057)

## 英文摘要

FIRAL is a recently proposed deterministic active learning algorithm for multiclass classification using logistic regression. It was shown to outperform the state-of-the-art in terms of accuracy and robustness and comes with theoretical performance guarantees. However, its scalability suffers when dealing with datasets featuring a large number of points n, dimensions d, and classes c, due to its O(c2d2 + nc2d) storage and O(c3(nd2 + bd3 + bn)) computational complexity where b is the number of points to select in active learning. To address these challenges, we propose an approximate algorithm with storage requirements reduced to O(n(d + c) + cd2) and a computational complexity of O(bncd2). Additionally, we present a parallel implementation on GPUs. We demonstrate the accuracy and scalability of our approach using MNIST, CIFAR-10, Caltech101, and ImageNet. The accuracy tests reveal no deterioration in accuracy compared to FIRAL. We report strong and weak scaling tests on up to 12 GPUs, for three million point synthetic dataset.

## 中文摘要

FIRAL 是最近提出的一种确定性主动学习算法，用于基于逻辑回归的多类分类。已有研究表明，它在准确性和鲁棒性方面优于当时的最先进方法，并附带理论性能保证。然而，当处理具有大量数据点 n、维度 d 和类别数 c 的数据集时，其可扩展性会受到影响，原因在于其 O(c²d² + nc²d) 的存储复杂度和 O(c³(nd² + bd³ + bn)) 的计算复杂度，其中 b 是主动学习中待选择的点数。为应对这些挑战，我们提出一种近似算法，将存储需求降低到 O(n(d + c) + cd²)，计算复杂度降低到 O(bncd²)。此外，我们给出了在 GPU 上的并行实现。我们使用 MNIST、CIFAR-10、Caltech101 和 ImageNet 验证了所提方法的准确性与可扩展性。准确性测试表明，与 FIRAL 相比精度没有下降。我们在多达 12 块 GPU 上、针对三百万点的合成数据集报告了强扩展和弱扩展测试。

## 英文关键词

Active learning, contrastive learning, GPU acceleration, iterative solvers, randomized linear algebra, message passing interface, performance analysis

## 中文关键词

主动学习；对比学习；GPU 加速；迭代求解器；随机线性代数；消息传递接口；性能分析

[返回 Machine Learning Applications](index.md) · [SC 2024 主页](../index.md)
