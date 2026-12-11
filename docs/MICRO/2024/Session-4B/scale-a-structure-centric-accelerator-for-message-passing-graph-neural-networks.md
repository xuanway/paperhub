---
title: "SCALE: A Structure-Centric Accelerator for Message Passing Graph Neural Networks"
description: "MICRO 2024 · Session 4B · SCALE：面向消息传递图神经网络的结构中心加速器"
tags:
  - "MICRO2024"
  - "Graph Neural Network"
  - "Accelerator"
  - "Dataflow Architecture"
---

# SCALE: A Structure-Centric Accelerator for Message Passing Graph Neural Networks

**中文标题：** SCALE：面向消息传递图神经网络的结构中心加速器

**所属 Session：** [Session 4B](index.md) · [MICRO 2024](../index.md)

**作者：** Lingxiang Yin, Sanjay Gandham, Mingjie Lin, Hao Zheng

**来源：** MICRO 2024，pp. 580–593；[DOI](https://doi.org/10.1109/MICRO61859.2024.00050)

## 英文摘要

Message passing paradigm has been widely used in developing complex Graph Neural Network (GNN) models, allowing for concise representations of edge and vertex-wise operations. Despite its pivotal role in theoretical advancement, the respective expression of edge and vertex operations, along with evolving GNN variants and datasets, has inevitably led to enormous computational complexity due to heterogeneous computation kernels. In particular, such inconsistent computation characteristics present new challenges in leveraging intermediate data reuse, ensuring both edge and vertex-wise workload balance, and sustaining system scalability. In this paper, we propose a structure-centric accelerator, SCALE, that can support a variety of message passing GNN models with improved parallelism, data reuse, and scalability. The central idea is to find latent similarities among GNN primitives such as shared dataflow structure, rather than strictly adhering to heterogeneous model structure. This serves as a hinge to homogenize inconsistencies in various GNN computation kernels. To accomplish this concept, SCALE consists of three unique designs, a novel systolic array-like architecture, a degree and vertex-aware scheduling, and a coherent dataflow tailored for fused graph and neural operations. The proposed systolic array-like architecture can support varying dataflows such as all-reduce, of distinct GNN operations improving parallelism, data reuse, and throughput. The degree and vertex-aware scheduling can remedy the workload imbalance encountered in vertex and edge-wise operations. Moreover, the proposed dataflow can unify the data movement of both graph and neural operators without extra communication and storage overheads. Our simulation results show that SCALE achieves 1.82× speedup and 38.9% energy reduction on average over the state-of-the-art GNN accelerators [1]–[4].

## 中文摘要

消息传递范式已被广泛用于构建复杂的图神经网络（GNN）模型，能以简洁形式表达边与顶点上的运算。尽管该范式在理论进展中处于核心地位，但对边与顶点运算的分别表达，加之 GNN 变体与数据集不断演化，因计算内核异构而不可避免地导致了巨大的计算复杂度。尤其是，这类不一致的计算特征在利用中间数据复用、确保边与顶点两侧的工作负载均衡以及维持系统可扩展性方面带来了新挑战。本文提出结构中心加速器 SCALE，能够以更好的并行度、数据复用与可扩展性支持多种消息传递 GNN 模型。其核心思想是在 GNN 原语之间寻找潜在相似性（例如共享的数据流结构），而非严格拘泥于异构的模型结构；这成为将各类 GNN 计算内核中的不一致性加以同质化的关键。为实现该理念，SCALE 包含三项独特设计：新颖的类脉动阵列架构、度数感知与顶点感知的调度，以及面向图运算与神经运算融合的一致数据流。所提出的类脉动阵列架构可支持 all-reduce 等不同数据流，从而提升各类 GNN 运算的并行度、数据复用与吞吐。度数感知与顶点感知的调度能够缓解顶点与边运算中出现的工作负载不均衡。此外，所提数据流可在不增加通信与存储开销的前提下统一图算子与神经算子的数据搬运。仿真结果表明，SCALE 相比最先进的 GNN 加速器 [1]–[4] 平均取得 1.82× 加速与 38.9% 的能耗降低。

## 英文关键词

graph neural network; message passing; accelerator; systolic array; dataflow

## 中文关键词

图神经网络；消息传递；加速器；脉动阵列；数据流

[返回 Session 4B](index.md) · [MICRO 2024 主页](../index.md)
