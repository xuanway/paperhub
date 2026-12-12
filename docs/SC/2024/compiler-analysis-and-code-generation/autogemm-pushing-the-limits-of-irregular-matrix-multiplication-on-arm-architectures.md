---
title: "autoGEMM: Pushing the Limits of Irregular Matrix Multiplication on Arm Architectures"
description: "SC 2024 · Compiler Analysis and Code Generation · autoGEMM：突破 Arm 架构上不规则矩阵乘法的极限"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Embedded and/or Reconfigurable Systems"
---

# autoGEMM: Pushing the Limits of Irregular Matrix Multiplication on Arm Architectures

**中文标题：** autoGEMM：突破 Arm 架构上不规则矩阵乘法的极限

**所属 Session：** [Compiler Analysis and Code Generation](index.md) · [SC 2024](../index.md)

**作者：** Du Wu, Jintao Meng, Wenxi Zhu, Minwen Deng, Xiao Wang, Tao Luo, Mohamed Wahib, Yanjie Wei

**来源：** SC 2024，pp. 292–306；[DOI](https://doi.org/10.1109/SC41406.2024.00027)

## 英文摘要

This paper presents an open-source library that pushes the limits of performance portability for irregular General Matrix Multiplication (GEMM) on the widely-used Arm architectures. Our library, autoGEMM, is designed to support a wide range of Arm processors: from edge devices to HPC-grade CPUs. autoGEMM generates optimized kernels for various hardware configurations by auto-combining fragments of auto-generated micro-kernels that employ hand-written optimizations to maximize computational efficiency. We optimize the kernel pipeline by tuning the register reuse and the data load/store overlapping. In addition, we use a dynamic tiling scheme to generate balanced tile shapes. Finally, we position autoGEMM on top of the TVM framework where our dynamic tiling scheme prunes the search space for TVM to identify the optimal combination of parameters for code optimization. Evaluations on five different classes of Arm chips demonstrate the advantages of autoGEMM. For small matrices, autoGEMM achieves 98% of peak and up to 2.0x speedup over state-of-the-art libraries such as LIBXSMM and LibShalom. For irregular matrices (i.e. tall skinny and long rectangles), autoGEMM is 1.3-2.0x faster than widely-used libraries such as OpenBLAS and Eigen. autoGEMM is publicly available at: https://github.com/wudu98/autoGEMM.

## 中文摘要

本文提出了一个开源库，它在广泛使用的 Arm 架构上将不规则通用矩阵乘法（GEMM）的性能可移植性推向极限。我们的库 autoGEMM 旨在支持从边缘设备到 HPC 级 CPU 的各类 Arm 处理器。autoGEMM 通过自动组合自动生成的微内核片段来为各种硬件配置生成优化内核，这些微内核片段采用手写优化以最大化计算效率。我们通过调优寄存器复用和数据加载/存储重叠来优化内核流水线。此外，我们采用动态分块方案来生成均衡的分块形状。最后，我们将 autoGEMM 置于 TVM 框架之上，其中我们的动态分块方案为 TVM 剪枝搜索空间，以确定用于代码优化的最佳参数组合。在五类不同 Arm 芯片上的评估展示了 autoGEMM 的优势。对于小矩阵，autoGEMM 达到峰值的 98%，并相对 LIBXSMM 和 LibShalom 等最先进库实现最高 2.0 倍加速。对于不规则矩阵（即高瘦矩阵和长矩形矩阵），autoGEMM 比 OpenBLAS 和 Eigen 等广泛使用的库快 1.3-2.0 倍。autoGEMM 已在以下地址公开：https://github.com/wudu98/autoGEMM。

## 中文关键词

通用矩阵乘法；Arm 架构；微内核；动态分块；性能可移植性

[返回 Compiler Analysis and Code Generation](index.md) · [SC 2024 主页](../index.md)
