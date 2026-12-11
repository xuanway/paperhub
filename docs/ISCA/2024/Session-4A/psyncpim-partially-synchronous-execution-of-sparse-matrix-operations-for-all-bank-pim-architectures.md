---
title: "pSyncPIM: Partially Synchronous Execution of Sparse Matrix Operations for All-Bank PIM Architectures"
description: "ISCA 2024 · Session 4A · pSyncPIM：面向全 Bank 存内计算架构的稀疏矩阵运算部分同步执行"
tags:
  - "ISCA2024"
  - "processing-in-memory"
  - "sparse matrix"
  - "memory bandwidth"
---

# pSyncPIM: Partially Synchronous Execution of Sparse Matrix Operations for All-Bank PIM Architectures

**中文标题：** pSyncPIM：面向全 Bank 存内计算架构的稀疏矩阵运算部分同步执行

**所属 Session：** [Session 4A](index.md) · [ISCA 2024](../index.md)

**作者：** Daehyeon Baek, Soojin Hwang, Jaehyuk Huh

**来源：** ISCA 2024，pp. 354–367；[DOI](https://doi.org/10.1109/ISCA59077.2024.00034)

## 英文摘要

Recent commercial incarnations of processing-in-memory (PIM) maintain the standard DRAM interface and employ the all-bank mode execution to maximize bank-level memory bandwidth. Such a synchronized all-bank PIM control can effectively manage conventional dense matrix-vector operations on evenly distributed matrices across banks with lock-step execution. Sparse matrix processing is another critical computation that can significantly benefit from the PIM architecture, but the current all-bank PIM control cannot support diverging executions due to the random sparsity. To accelerate such sparse matrix applications, this paper proposes a partially synchronous execution on sparse matrix-vector multiplication (SpMV) and sparse triangular matrix-vector solve (SpTRSV), filling the gap between the practical constraint of PIM and the irregular nature of sparse computation. It allows the execution of the processing unit of each bank to diverge in a limited way to manage the irregular execution path of sparse matrix computation. It proposes compaction and distribution policies for the input matrix and vector. In addition to SpMV, this paper identifies SpTRSV is another key kernel, and proposes SpTRSV acceleration on PIM technology. The experimental evaluation shows that the new sparse PIM architecture outperforms NVIDIA Geforce RTX 3080 GPU by 4.43× speed-up for SpMV and 3.53× speed-up for SpTRSV with a similar amount of DRAM bandwidth.

## 中文摘要

近期的商用存内计算（processing-in-memory，PIM）实现保持了标准 DRAM 接口，并采用全 Bank（all-bank）模式执行以最大化 Bank 级内存带宽。这种同步化的全 Bank PIM 控制能够以锁步（lock-step）执行的方式，有效处理在 Bank 间均匀分布的传统稠密矩阵-向量运算。稀疏矩阵处理是另一类可从 PIM 架构中显著受益的关键计算，但当前的全 Bank PIM 控制无法支持由随机稀疏性带来的发散执行。为加速此类稀疏矩阵应用，本文提出在稀疏矩阵-向量乘（SpMV）与稀疏三角矩阵-向量求解（SpTRSV）上采用部分同步执行，以弥合 PIM 的实际约束与稀疏计算的不规则特性之间的鸿沟。它允许各 Bank 的处理单元以受限的方式发散，从而处理稀疏矩阵计算的不规则执行路径。本文提出了针对输入矩阵与向量的压缩（compaction）与分布（distribution）策略。除 SpMV 之外，本文还指出 SpTRSV 是另一个关键内核，并提出在 PIM 技术上实现 SpTRSV 加速。实验评估表明，在相近的 DRAM 带宽下，这种新的稀疏 PIM 架构在 SpMV 上比 NVIDIA Geforce RTX 3080 GPU 取得 4.43× 的加速，在 SpTRSV 上取得 3.53× 的加速。

## 英文关键词

processing-in-memory; sparse matrix; memory bandwidth; predicated execution

## 中文关键词

存内计算；稀疏矩阵；内存带宽；谓词执行

[返回 Session 4A](index.md) · [ISCA 2024 主页](../index.md)
