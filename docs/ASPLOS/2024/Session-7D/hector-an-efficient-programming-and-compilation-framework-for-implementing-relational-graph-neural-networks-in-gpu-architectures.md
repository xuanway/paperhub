---
title: "Hector: An Efficient Programming and Compilation Framework for Implementing Relational Graph Neural Networks in GPU Architectures"
description: "ASPLOS 2024 · Session 7D · Hector：在 GPU 架构中实现关系图神经网络的高效编程与编译框架"
tags:
  - "ASPLOS2024"
  - "relational graph neural networks"
  - "intermediate representation"
  - "code generation"
---

# Hector: An Efficient Programming and Compilation Framework for Implementing Relational Graph Neural Networks in GPU Architectures

**中文标题：** Hector：在 GPU 架构中实现关系图神经网络的高效编程与编译框架

**所属 Session：** [Session 7D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Kun Wu, Mert Hidayetoğlu, Xiang Song, Sitao Huang, Da Zheng, Israt Nisa, Wen-Mei Hwu

**来源：** ASPLOS 2024 第 3 卷，pp. 528–544；[DOI](https://doi.org/10.1145/3620666.3651322)

## 英文摘要

Relational graph neural networks (RGNNs) are graph neural networks with dedicated structures for modeling the different types of nodes and edges in heterogeneous graphs. While RGNNs have been increasingly adopted in many real-world applications due to their versatility and accuracy, they pose performance and system design challenges: inherent memory-intensive computation patterns, the gap between the programming interface and kernel APIs, and heavy programming effort required to optimize kernels caused by their coupling with data layout and heterogeneity. To systematically address these challenges, we propose Hector, a novel two-level intermediate representation and its code generator framework that (a) captures the key properties of RGNN models, and opportunities to reduce memory accesses in inter-operator scheduling and materialization, (b) generates code with flexible data access schemes to eliminate redundant data copies, and (c) decouples model semantics, data layout, and operators-specific optimizations from each other to reduce programming effort. By building on one general matrix multiply (GEMM) template and a node/edge traversal template, Hector achieves up to 9.9× speed-up in inference and 43.7× speed-up in training compared with the state-of-the-art public systems on select models, RGCN, RGAT and HGT, when running heterogeneous graphs provided by Deep Graph Library (DGL) and Open Graph Benchmark (OGB). In addition, Hector does not trigger any out-of-memory (OOM) exception in these tests. We also propose linear operator reordering and compact materialization to further accelerate the system by up to 3.8×. As an indicator of the reduction of programming effort, Hector takes in 51 lines of code expressing the three models and generates a total of 8K lines of CUDA and C++ code. Through profiling, we found that higher memory efficiency allows Hector to accommodate larger input and therefore attain higher throughput in forward propagation, while backward propagation is bound by latency introduced by atomic updates and outer products.

## 中文摘要

关系图神经网络（RGNN）是带有专用结构、用于对异构图中的不同节点与边类型建模的图神经网络。尽管 RGNN 因其通用性与准确率在许多真实应用中日益被采用，但它们带来了性能与系统设计上的挑战：固有的内存密集型计算模式、编程接口与内核 API 之间的鸿沟，以及由于与数据布局和异构性耦合而优化内核所需的大量编程工作。为系统性地应对这些挑战，我们提出 Hector，一种新颖的两级中间表示及其代码生成器框架，它（a）捕获 RGNN 模型的关键特性，以及算子间调度与物化中减少内存访问的机会，（b）生成具有灵活数据访问方案的代码以消除冗余数据拷贝，（c）将模型语义、数据布局和算子特定优化彼此解耦，以减少编程工作。通过构建在一个通用矩阵乘（GEMM）模板和一个节点/边遍历模板之上，在运行 Deep Graph Library（DGL）和 Open Graph Benchmark（OGB）提供的异构图时，Hector 在选定模型 RGCN、RGAT 和 HGT 上相比最先进的公开系统分别实现最高 9.9× 的推理加速和 43.7× 的训练加速。此外，在这些测试中 Hector 未触发任何内存不足（OOM）异常。我们还提出线性算子重排序和紧凑物化，将系统进一步加速最高 3.8×。作为编程工作量减少的指标，Hector 仅需 51 行代码来表达这三个模型，并生成总计 8K 行 CUDA 和 C++ 代码。通过性能分析，我们发现更高的内存效率使 Hector 能够容纳更大的输入，从而在前向传播中获得更高的吞吐量，而反向传播则受限于原子更新和外积带来的延迟。

## 英文关键词

relational graph neural networks ; intermediate representation ; code generation ; GPU ; heterogeneous graphs

## 中文关键词

关系图神经网络；中间表示；代码生成；GPU；异构图

[返回 Session 7D](index.md) · [ASPLOS 2024 主页](../index.md)