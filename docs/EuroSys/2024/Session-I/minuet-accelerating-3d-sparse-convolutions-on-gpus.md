---
title: "Minuet: Accelerating 3D Sparse Convolutions on GPUs"
description: "EuroSys 2024 · Session I · Minuet：在 GPU 上加速 3D 稀疏卷积"
tags:
  - "EuroSys2024"
  - "3D Point Cloud"
  - "Sparse Convolution"
  - "GPUs"
---

# Minuet: Accelerating 3D Sparse Convolutions on GPUs

**中文标题：** Minuet：在 GPU 上加速 3D 稀疏卷积

**所属 Session：** [Session I](index.md) · [EuroSys 2024](../index.md)

**作者：** Jiacheng Yang（University of Toronto / Vector Institute）；Christina Giannoula（University of Toronto）；Jun Wu（Amazon）；Mostafa Elhoushi（Meta）；James Gleeson（Samsung AI Centre Toronto）；Gennady Pekhimenko（University of Toronto / Vector Institute）

**来源：** EuroSys 2024，pp. 786–802；[DOI](https://doi.org/10.1145/3627703.3629560)

## 英文摘要

Sparse Convolution (SC) is widely used for processing 3D point clouds that are inherently sparse. Different from dense convolution, SC preserves the sparsity of the input point cloud by only allowing outputs to specific locations. To efficiently computeSC, priorSC engines first use hash tables to build a kernel map that stores the necessary General Matrix Multiplication (GEMM) operations to be executed (Map step), and then use a Gather-GEMM-Scatter process to execute these GEMM operations (GMaS step). In thiswork, we analyze the shortcomings of prior state-of-the-artSC engines, and propose Minuet, a novel memory-efficientSC engine tailored for modern GPUs. Minuet proposes to (i) replace the hash tables used in the Map step with a novel segmented sorting double-traversed binary search algorithm that highly utilizes the on-chip memory hierarchy of GPUs, (ii) use a lightweight scheme to autotune the tile size in the Gather and Scatter operations of the GMaS step, such that to adapt the execution to the particular characteristics of eachSC layer, dataset, and GPU architecture, and (iii) employ a padding-efficient GEMM grouping approach that reduces both memory padding and kernel launching overheads. Our evaluations show that Minuet significantly outperforms priorSC engines by on average 1.74× (up to 2.22×) for end-to-endpoint cloud network executions. Our novel segmented sorting double-traversed binary search algorithm achieves superior speedups by 15.8× on average (up to 26.8×) over priorSC engines in the Map step. The source code of Minuet is publicly available at https://github.com/UofT-EcoSystem/Minuet.

## 中文摘要

稀疏卷积（SC）被广泛用于处理本身稀疏的 3D 点云。与稠密卷积不同，SC 只允许输出到特定位置，从而保持输入点云的稀疏性。为高效地计算 SC，此前的 SC 引擎首先使用哈希表构建核映射（kernel map），其中存储需要执行的通用矩阵乘法（GEMM）操作（Map 步骤），然后使用 Gather-GEMM-Scatter 流程执行这些 GEMM 操作（GMaS 步骤）。在本工作中，我们分析了此前最先进的 SC 引擎的不足之处，并提出 Minuet，一种面向现代 GPU 的新型内存高效 SC 引擎。Minuet 提出：(i) 用一种新颖的分段排序双向遍历二分查找算法替代 Map 步骤中使用的哈希表，该算法高度利用 GPU 的片上存储层次；(ii) 使用一种轻量级方案自动调优 GMaS 步骤中 Gather 与 Scatter 操作的 tile 大小，以使执行过程适配每个 SC 层、数据集和 GPU 架构的具体特征；(iii) 采用一种填充高效的 GEMM 分组方法，以减少内存填充和内核启动开销。我们的评估表明，对于端到端的点云网络执行，Minuet 显著优于此前的 SC 引擎，平均达到 1.74×（最高 2.22×）的加速。我们新颖的分段排序双向遍历二分查找算法在 Map 步骤中相比此前的 SC 引擎取得了平均 15.8×（最高 26.8×）的优异加速。Minuet 的源代码公开于 https://github.com/UofT-EcoSystem/Minuet。

## 英文关键词

3D Point Cloud; Sparse Convolution; GPUs

## 中文关键词

3D 点云；稀疏卷积；GPU

## 代码与研究制品

- 代码仓库：[https://github.com/UofT-EcoSystem/Minuet](https://github.com/UofT-EcoSystem/Minuet)

以上入口来自论文正文或 Artifact 附录。

[返回 Session I](index.md) · [EuroSys 2024 主页](../index.md)
