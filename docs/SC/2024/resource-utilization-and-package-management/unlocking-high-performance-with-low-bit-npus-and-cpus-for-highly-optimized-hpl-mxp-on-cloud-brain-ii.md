---
title: "Unlocking High-Performance with Low-Bit NPUs and CPUs for Highly Optimized HPL-MxP on Cloud Brain II"
description: "SC 2024 · Resource Utilization and Package Management · 在 Cloud Brain II 上以低位宽 NPU 与 CPU 释放高性能：高度优化的 HPL-MxP"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Codesign"
---

# Unlocking High-Performance with Low-Bit NPUs and CPUs for Highly Optimized HPL-MxP on Cloud Brain II

**中文标题：** 在 Cloud Brain II 上以低位宽 NPU 与 CPU 释放高性能：高度优化的 HPL-MxP

**所属 Session：** [Resource Utilization and Package Management](index.md) · [SC 2024](../index.md)

**作者：** Weicheng Xue, Kai Yang, Yongxiang Liu, Dengdong Fan, Pengxiang Xu, Yonghong Tian

**来源：** SC 2024，pp. 1298–1313；[DOI](https://doi.org/10.1109/SC41406.2024.00088)

## 英文摘要

Mix-precision computation is crucial for artificial intelligence and scientific computing applications. However, as novel chips with innovative architectures emerge, harnessing their computational capabilities presents significant challenges. While existing algorithms for the HPL-MxP LU factorization excel on homogeneous systems, they often encounter difficulties on specialized heterogeneous architectures. This deficiency arises from inadequate optimization for computation, memory access, and communication, hindering effective mixed-precision acceleration. This work introduces an algorithm-hardware co-optimization approach for LU factorization on specialized NPUs and CPUs, leveraging their unique architectures. A novel multi-iteration fusion method for general matrix multiplication is proposed, strategically designed to maximize on-chip L1 buffer utilization, effectively overcoming the notorious ”memory wall”. Additionally, a multi-stage, multi-level heterogeneous pipeline for LU factorization in an accelerator-CPU cloud environment is presented, where compute-intensive matrix multiplications are offloaded to NPUs while CPUs handle the remaining tasks. The co-optimization approach fosters deep collaboration between CPUs and accelerators, thereby unlocking enhanced performance.

## 中文摘要

混合精度计算对人工智能和科学计算应用至关重要。然而，随着具有创新架构的新型芯片不断涌现，充分发挥其计算能力面临重大挑战。现有的 HPL-MxP LU 分解算法在同构系统上表现出色，但在专用异构架构上往往遭遇困难。这一缺陷源于对计算、内存访问和通信的优化不足，阻碍了有效的混合精度加速。本工作针对专用 NPU 与 CPU 提出了一种 LU 分解的算法-硬件协同优化方法，充分利用它们独特的架构。我们提出了一种新颖的通用矩阵乘法多迭代融合方法，其设计策略性地最大化片上 L1 缓冲区利用率，有效克服了著名的“内存墙”。此外，我们提出了一种在加速器-CPU 云环境中、用于 LU 分解的多阶段多层次异构流水线，其中计算密集型的矩阵乘法被卸载到 NPU，而 CPU 处理其余任务。该协同优化方法促进了 CPU 与加速器之间的深度协作，从而释放出更强的性能。

## 中文关键词

混合精度计算；HPL-MxP；LU 分解；低位宽 NPU；异构流水线

[返回 Resource Utilization and Package Management](index.md) · [SC 2024 主页](../index.md)
