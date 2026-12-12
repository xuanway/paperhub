---
title: "Mille-feuille: A Tile-Grained Mixed-Precision Single-Kernel Conjugate Gradient Solver on GPUs"
description: "SC 2024 · High-Performance Solvers · Mille-feuille：GPU 上 tile 粒度的混合精度单 kernel 共轭梯度求解器"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Linear Algebra"
---

# Mille-feuille: A Tile-Grained Mixed-Precision Single-Kernel Conjugate Gradient Solver on GPUs

**中文标题：** Mille-feuille：GPU 上 tile 粒度的混合精度单 kernel 共轭梯度求解器

**所属 Session：** [High-Performance Solvers](index.md) · [SC 2024](../index.md)

**作者：** Dechuang Yang, Yuxuan Zhao, Yiduo Niu, Weile Jia, En Shao, Weifeng Liu, Guangming Tan, Zhou Jin

**来源：** SC 2024，pp. 916–931；[DOI](https://doi.org/10.1109/SC41406.2024.00064)

## 英文摘要

Conjugate gradient (CG) and biconjugate gradient stabilized (BiCGSTAB) are effective methods used for solving sparse linear systems. We in this paper propose Mille-feuille, a new solver for accelerating CG and BiCGSTAB on GPUs. We first analyze the two methods and list three findings related to the use of mixed precision, the reduction of kernel synchronization costs, and the awareness of partial convergence during the iteration steps. Then, (1) to enable tile-grained mixed precision, we develop a tiled sparse format; (2) to reduce synchronization costs, we leverage atomic operations that make the whole solving procedure work within a single GPU kernel; (3) to support a partial convergence-aware mixed precision strategy, we enable tile-wise on-chip dynamic precision conversion within the single kernel at runtime. The experimental results on an NVIDIA A100 and an AMD MI210 show that the Mille-feuille solver outperforms baseline implementations using the vendor-support cuSPARSE/hipSPARSE as well as two state-of-the-art libraries PETSc and Ginkgo by a factor of on average 3.03x/2.68x, 5.37x, 4.36x (up to 8.77x/7.14x, 16.54x, 15.69x) in CG, on average 2.65x/2.32x, 3.57x, 3.78x (up to 7.51x/6.63x, 16.64x, 11.73x) in BiCGSTAB, on average 3.82x/3.47x (up to 40.38x/47.75x) in preconditioned CG (PCG), on average 1.79x/1.63x (up to 45.63x/44.34x) in preconditioned BiCGSTAB (PBiCGSTAB), respectively.

## 中文摘要

共轭梯度（CG）和稳定化双共轭梯度（BiCGSTAB）是求解稀疏线性系统的有效方法。本文提出 Mille-feuille，一种在 GPU 上加速 CG 和 BiCGSTAB 的新求解器。我们首先分析这两种方法，并给出与混合精度使用、kernel 同步开销降低以及迭代步中部分收敛感知相关的三项发现。然后，（1）为支持 tile 粒度的混合精度，我们开发了一种分块稀疏格式；（2）为降低同步开销，我们利用原子操作使整个求解过程在单个 GPU kernel 内完成；（3）为支持部分收敛感知的混合精度策略，我们在运行时于单 kernel 内实现按 tile 的片上动态精度转换。在 NVIDIA A100 和 AMD MI210 上的实验结果表明，Mille-feuille 求解器在 CG 中优于使用厂商支持的 cuSPARSE/hipSPARSE 的基线实现以及 PETSc 和 Ginkgo 这两个最先进库，平均加速分别为 3.03×/2.68×、5.37×、4.36×（最高 8.77×/7.14×、16.54×、15.69×），在 BiCGSTAB 中平均分别为 2.65×/2.32×、3.57×、3.78×（最高 7.51×/6.63×、16.64×、11.73×），在预处理 CG（PCG）中平均分别为 3.82×/3.47×（最高 40.38×/47.75×），在预处理 BiCGSTAB（PBiCGSTAB）中平均分别为 1.79×/1.63×（最高 45.63×/44.34×）。

## 英文关键词

CG, BiCGSTAB, mixed precision, GPU

## 中文关键词

共轭梯度；BiCGSTAB；混合精度；GPU

[返回 High-Performance Solvers](index.md) · [SC 2024 主页](../index.md)
