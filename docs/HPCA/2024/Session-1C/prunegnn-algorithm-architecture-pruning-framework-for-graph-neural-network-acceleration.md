---
title: "PruneGNN: Algorithm-Architecture Pruning Framework for Graph Neural Network Acceleration"
description: "HPCA 2024 · GNN"
tags:
  - "HPCA2024"
  - "GNN"
---

# PruneGNN: Algorithm-Architecture Pruning Framework for Graph Neural Network Acceleration

**作者：** Deniz Gurevin, Mohsin Shan, Shaoyi Huang, MD Amit Hasan, Caiwen Ding, Omer Khan（University of Connecticut）

**会议：** HPCA 2024，pp. 108–123；[DOI](https://doi.org/10.1109/HPCA57654.2024.00019)

---

## 中文标题

PruneGNN：面向图神经网络加速的算法—架构协同剪枝框架

## 英文摘要

Performing training and inference for Graph Neural Networks (GNNs) under tight latency constraints has become increasingly difficult as the size of real-world input graphs continue to grow. Compared to traditional DNNs, GNNs present unique computational challenges due to their massive, unstructured, and sparse input graphs. Prior works have applied irregular and structured model pruning techniques to reduce the complexity of GNNs to accelerate GNN performance. However, irregular pruning techniques presented in the literature use floating point operations to estimate GNN performance, which does not reveal the true performance implications of model sparsity caused by the diminished parallelism of sparse matrix multiplication kernels. This paper quantitatively shows that irregular sparsity in GNN models is unable to be exploited to improve performance in parallel architectures that employ highly vectorized hardware. While structured pruning can overcome these issues, the existing structured pruning work for GNNs introduces performance scalability challenges as low-dimensional mapping of the pruned model is unable to exploit the full parallelism potential of the GPU's vectorized hardware.

We propose PruneGNN, an optimized algorithm-architecture framework for structured GNN pruning. At the algorithm level, a dimension-pruning-aware sparse training method is proposed that achieves high sparsity while maintaining accuracy. At the architecture level, novel SIMD-aware kernels are proposed that exploit matrix-operator-level parallelism and unlock performance gains with reduced-dimension GNN models. The efficacy of the proposed framework is evaluated for end-to-end inference as well as training performance using real-world dynamic and static graphs on representative GNN models. Experimental results using an NVIDIA A100 GPU show that PruneGNN achieves an average of 2× speedup over the prior structured pruning work for state-of-the-art GNN models.

## 中文摘要

随着真实输入图规模持续增长，在严苛时延约束下完成图神经网络（GNN）的训练与推理日益困难。与传统 DNN 相比，GNN 因其输入图规模庞大、无结构且稀疏而带来独特的计算挑战。已有工作采用非结构化与结构化模型剪枝技术来降低 GNN 复杂度以加速其性能。然而，文献中的非结构化剪枝技术以浮点运算次数来估计 GNN 性能，这无法反映稀疏矩阵乘法内核并行度下降所导致的模型稀疏性的真实性能影响。本文定量表明，在采用高度向量化硬件的并行架构上，GNN 模型中的非结构化稀疏无法被用于提升性能。虽然结构化剪枝能够克服这些问题，但现有面向 GNN 的结构化剪枝工作引入了性能可扩展性挑战：剪枝模型的低维映射无法充分挖掘 GPU 向量化硬件的并行潜力。

我们提出 PruneGNN——一个面向结构化 GNN 剪枝的优化算法—架构框架。在算法层面，提出一种维度剪枝感知的稀疏训练方法，在保持精度的同时实现高稀疏度；在架构层面，提出新颖的 SIMD 感知内核，挖掘矩阵算子级并行性，并在降维后的 GNN 模型上释放性能增益。我们使用代表性 GNN 模型、以真实动态图与静态图评估了该框架在端到端推理与训练上的效果。基于 NVIDIA A100 GPU 的实验结果表明，相较此前面向最先进 GNN 模型的结构化剪枝工作，PruneGNN 平均取得 2× 加速。

## 英文关键词

graph neural network; structured pruning; sparse training; SIMD kernels; GPU acceleration

## 中文关键词

图神经网络；结构化剪枝；稀疏训练；SIMD 内核；GPU 加速

[返回 Session 1C](index.md) · [HPCA 2024 主页](../index.md)
