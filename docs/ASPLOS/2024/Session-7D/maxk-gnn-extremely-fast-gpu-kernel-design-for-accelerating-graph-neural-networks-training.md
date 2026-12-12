---
title: "MaxK-GNN: Extremely Fast GPU Kernel Design for Accelerating Graph Neural Networks Training"
description: "ASPLOS 2024 · Session 7D · MaxK-GNN：加速图神经网络训练的极速 GPU 内核设计"
tags:
  - "ASPLOS2024"
  - "Graph Neural Network"
  - "SpMM"
  - "SpGEMM"
---

# MaxK-GNN: Extremely Fast GPU Kernel Design for Accelerating Graph Neural Networks Training

**中文标题：** MaxK-GNN：加速图神经网络训练的极速 GPU 内核设计

**所属 Session：** [Session 7D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hongwu Peng, Xi Xie, Kaustubh Shivdikar, Md Amit Hasan, Jiahui Zhao, Shaoyi Huang, Omer Khan, David Kaeli, Caiwen Ding

**来源：** ASPLOS 2024 第 2 卷，pp. 683–698；[DOI](https://doi.org/10.1145/3620665.3640426)

## 英文摘要

In the acceleration of deep neural network training, the graphics processing unit (GPU) has become the mainstream platform. GPUs face substantial challenges on Graph Neural Networks (GNNs), such as workload imbalance and memory access irregularities, leading to underutilized hardware. Existing solutions such as PyG, DGL with cuSPARSE, and GNNAdvisor frameworks partially address these challenges. However, the memory traffic involved with Sparse-Dense Matrix Matrix Multiplication (SpMM) is still significant. We argue that drastic performance improvements can only be achieved by the vertical optimization of algorithm and system innovations, rather than treating the speedup optimization as an “after-thought” (i.e., (i) given a GNN algorithm, designing an accelerator, or (ii) given hardware, mainly optimizing the GNN algorithm). In this paper, we present MaxK-GNN, an advanced high-performance GPU training system integrating algorithm and system innovation. (i) We introduce the MaxK nonlinearity and provide a theoretical analysis of MaxK nonlinearity as a universal approximator, and present the Compressed Balanced Sparse Row (CBSR) format, designed to store the data and index of the feature matrix after nonlinearity; (ii) We design a coalescing enhanced forward computation with row-wise product-based Sparse Matrix-Matrix Multiplication (SpGEMM) Kernel using CBSR for input feature matrix fetching and strategic placement of a sparse output accumulation buffer in shared memory; (iii) We develop an optimized backward computation with outer product-based and Sampled Sparse Matrix Dense Matrix Multiplication (SSpMM) Kernel. We conduct extensive evaluations of MaxK-GNN and report the system training time. Experiments show that MaxK-GNN system could approach the speedup limit according to Amdahl’s law. We achieve comparable accuracy to SOTA GNNs, but at a significantly increased speed: 3.22×/4.24× speedup (vs. 5.52×/7.27×) on Reddit compared to DGL and GNNAdvisor implementations. Our implementation can be found on GitHub1.

## 中文摘要

在深度神经网络训练的加速中，图形处理器（GPU）已成为主流平台。GPU 在图神经网络（GNN）上面临重大挑战，例如工作负载不均衡和内存访问不规则，导致硬件利用率不足。现有解决方案如 PyG、带 cuSPARSE 的 DGL 以及 GNNAdvisor 框架部分解决了这些挑战。然而，稀疏-稠密矩阵矩阵乘法（SpMM）所涉及的内存流量仍然很大。我们认为，只有通过算法与系统创新的垂直优化，而不是把加速优化当作“事后补充”（即（i）给定 GNN 算法去设计加速器，或（ii）给定硬件主要优化 GNN 算法），才能实现性能的大幅提升。本文提出 MaxK-GNN，一个集成算法与系统创新的先进高性能 GPU 训练系统。（i）我们引入 MaxK 非线性，并对 MaxK 非线性作为通用近似器给出理论分析，同时提出压缩平衡稀疏行（CBSR）格式，用于存储非线性之后特征矩阵的数据与索引；（ii）我们设计了合并增强的前向计算，使用基于行内积的稀疏矩阵-矩阵乘法（SpGEMM）内核，采用 CBSR 进行输入特征矩阵读取，并在共享内存中策略性地放置稀疏输出累加缓冲区；（iii）我们开发了优化的反向计算，使用基于外积的采样稀疏矩阵稠密矩阵乘法（SSpMM）内核。我们对 MaxK-GNN 进行了广泛评估，并报告系统训练时间。实验表明，MaxK-GNN 系统可以逼近 Amdahl 定律所给出的加速上限。我们达到了与 SOTA GNN 相当的准确率，但速度显著提升：在 Reddit 上相比 DGL 和 GNNAdvisor 实现分别取得 3.22×/4.24× 的加速（对应 5.52×/7.27×）。我们的实现可在 GitHub1 上找到。

## 英文关键词

Graph Neural Network ; SpMM ; SpGEMM ; Sampled Sparse Matrix Dense Matrix Multiplication (SSpMM) ; MaxK Nonlinearity ; parallel computing ; GPUs

## 中文关键词

图神经网络；SpMM；SpGEMM；采样稀疏矩阵稠密矩阵乘法（SSpMM）；MaxK 非线性；并行计算；GPU

[返回 Session 7D](index.md) · [ASPLOS 2024 主页](../index.md)