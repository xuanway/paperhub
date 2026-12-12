---
title: "TorchGT: A Holistic System for Large-scale Graph Transformer Training"
description: "SC 2024 · Efficient Transformers · TorchGT：面向大规模图 Transformer 训练的整体性系统"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
---

# TorchGT: A Holistic System for Large-scale Graph Transformer Training

**中文标题：** TorchGT：面向大规模图 Transformer 训练的整体性系统

**所属 Session：** [Efficient Transformers](index.md) · [SC 2024](../index.md)

**作者：** Meng Zhang, Jie Sun, Qinghao Hu, Peng Sun, Zeke Wang, Yonggang Wen, Tianwei Zhang

**来源：** SC 2024，pp. 1210–1226；[DOI](https://doi.org/10.1109/SC41406.2024.00083)

## 英文摘要

Graph Transformer is a new architecture that surpasses GNNs in graph learning. While there emerge inspiring algorithm advancements, their practical adoption is still limited, particularly on real-world graphs involving up to millions of nodes. We observe existing graph transformers fail on large-scale graphs mainly due to heavy computation, limited scalability and inferior model quality. Motivated by these observations, we propose TORCHGT, the first efficient, scalable, and accurate graph transformer training system. TORCHGT optimizes training at three different levels. At algorithm level, by harnessing the graph sparsity, TORCHGT introduces a Dual-interleaved Attention which is computation-efficient and accuracy-maintained. At runtime level, TORCHGT scales training across workers with a communication-light Cluster-aware Graph Parallelism. At kernel level, an Elastic Computation Reformation further optimizes the computation by reducing memory access latency in a dynamic way. Extensive experiments demonstrate that TORCHGT boosts training by up to 62.7× and supports graph sequence lengths of up to 1M.

## 中文摘要

图 Transformer 是一种在图学习上超越 GNN 的新架构。尽管出现了令人振奋的算法进展，但其实际采用仍然有限，尤其是在涉及多达数百万节点的真实世界图上。我们观察到，现有图 Transformer 在大规模图上失败，主要归因于计算繁重、可扩展性受限以及模型质量较差。受这些观察启发，我们提出 TORCHGT，首个高效、可扩展且准确的图 Transformer 训练系统。TORCHGT 在三个不同层次上优化训练。在算法层，通过利用图的稀疏性，TORCHGT 引入了计算高效且保持精度的双交织注意力（Dual-interleaved Attention）。在运行时层，TORCHGT 通过通信轻量的集群感知图并行（Cluster-aware Graph Parallelism）在多个工作节点间扩展训练。在内核层，弹性计算重构（Elastic Computation Reformation）以动态方式降低内存访问延迟，进一步优化计算。大量实验表明，TORCHGT 将训练最高提升 62.7×，并支持长达 1M 的图序列长度。

## 英文关键词

Graph Transformer, Distributed Training, Sparse Attention, Graph Parallelism

## 中文关键词

图 Transformer；分布式训练；稀疏注意力；图并行

[返回 Efficient Transformers](index.md) · [SC 2024 主页](../index.md)
