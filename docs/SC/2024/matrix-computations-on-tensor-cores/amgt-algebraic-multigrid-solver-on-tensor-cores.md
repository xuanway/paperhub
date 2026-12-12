---
title: "AmgT: Algebraic Multigrid Solver on Tensor Cores"
description: "SC 2024 · Matrix Computations on Tensor Cores · AmgT：张量核心上的代数多重网格求解器"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# AmgT: Algebraic Multigrid Solver on Tensor Cores

**中文标题：** AmgT：张量核心上的代数多重网格求解器

**所属 Session：** [Matrix Computations on Tensor Cores](index.md) · [SC 2024](../index.md)

**作者：** Yuechen Lu, Lijie Zeng, Tengcheng Wang, Xu Fu, Wenxuan Li, Helin Cheng, Dechuang Yang, Zhou Jin, Marc Casas, Weifeng Liu

**来源：** SC 2024，pp. 823–838；[DOI](https://doi.org/10.1109/SC41406.2024.00058)

## 英文摘要

Algebraic multigrid (AMG) methods are particularly efficient to solve a wide range of sparse linear systems, due to their good flexibility and adaptability. Even though modern parallel devices, such as GPUs, brought massive parallelism to AMG, the latest major hardware features, i.e., tensor core units and their low precision compute power, have not been exploited to accelerate AMG. This paper proposes AmgT, a new AMG solver that utilizes the tensor core and mixed precision ability of the latest GPUs during multiple phases of the AMG algorithm. Considering that the sparse general matrix-matrix multiplication (SpGEMM) and sparse matrix-vector multiplication (SpMV) are extensively used in the setup and solve phases, respectively, we propose a novel method based on a new unified sparse storage format that leverages tensor cores and their variable precision. Our method improves both the performance of GPU kernels, and also reduces the cost of format conversion in the whole data flow of AMG. To better utilize the algorithm components in existing libraries, the data format and compute kernels of the AmgT solver are incorporated into the HYPRE library. The experimental results on NVIDIA A100, H100 and AMD MI210 GPUs show that our AmgT outperforms the original GPU version of HYPRE by a factor of on geomean 1.46×, 1.32× and 2.24×(up to 2.10×, 2.06× and 3.67×), respectively.

## 中文摘要

代数多重网格（AMG）方法因其良好的灵活性和适应性，在求解各类稀疏线性系统时特别高效。尽管现代并行设备（如 GPU）为 AMG 带来了大规模并行性，但最新的主要硬件特性，即张量核心单元及其低精度计算能力，尚未被用于加速 AMG。本文提出 AmgT，一种新的 AMG 求解器，在 AMG 算法的多个阶段利用最新 GPU 的张量核心与混合精度能力。考虑到稀疏通用矩阵-矩阵乘法（SpGEMM）和稀疏矩阵-向量乘法（SpMV）分别被广泛用于 setup 和 solve 阶段，我们基于一种新的统一稀疏存储格式提出了一种新方法，该格式利用张量核心及其可变精度。我们的方法既提升了 GPU kernel 的性能，也降低了 AMG 整体数据流中的格式转换开销。为了更好地利用现有库中的算法组件，AmgT 求解器的数据格式与计算 kernel 被集成到 HYPRE 库中。在 NVIDIA A100、H100 和 AMD MI210 GPU 上的实验结果表明，我们的 AmgT 相比 HYPRE 的原始 GPU 版本，几何平均分别加速 1.46×、1.32× 和 2.24×（最高 2.10×、2.06× 和 3.67×）。

## 英文关键词

AMG, SpGEMM, SpMV, tensor core unit, mixed precision

## 中文关键词

AMG；SpGEMM；SpMV；张量核心单元；混合精度

[返回 Matrix Computations on Tensor Cores](index.md) · [SC 2024 主页](../index.md)
