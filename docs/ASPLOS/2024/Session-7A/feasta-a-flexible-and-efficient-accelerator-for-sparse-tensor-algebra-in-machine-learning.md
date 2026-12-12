---
title: "FEASTA: A Flexible and Efficient Accelerator for Sparse Tensor Algebra in Machine Learning"
description: "ASPLOS 2024 · Session 7A · FEASTA：面向机器学习中稀疏张量代数的灵活高效加速器"
tags:
  - "ASPLOS2024"
  - "Sparse Computation"
  - "Tensor Algebra"
  - "Instruction Set Architecture"
---

# FEASTA: A Flexible and Efficient Accelerator for Sparse Tensor Algebra in Machine Learning

**中文标题：** FEASTA：面向机器学习中稀疏张量代数的灵活高效加速器

**所属 Session：** [Session 7A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Kai Zhong, Zhenhua Zhu, Guohao Dai, Hongyi Wang, Xinhao Yang, Haoyu Zhang, Jin Si, Qiuli Mao, Shulin Zeng, Ke Hong, Genghan Zhang, Huazhong Yang, Yu Wang

**来源：** ASPLOS 2024 第 3 卷，pp. 349–366；[DOI](https://doi.org/10.1145/3620666.3651336)

## 英文摘要

Recently, sparse tensor algebra (SpTA) plays an increasingly important role in machine learning. However, due to the unstructured sparsity of SpTA, the general-purpose processors (e.g., GPU and CPU) are inefficient because of the underutilized hardware resources. Sparse kernel accelerators are optimized for specific tasks. However, their dedicated processing units and data paths cannot effectively support other SpTA tasks with different dataflow and various sparsity, resulting in performance degradation. This paper proposes FEASTA, a Flexible and Efficient Accelerator for Sparse Tensor Algebra. To process general SpTA tasks with various sparsity e – ciently, we design FEASTA meticulously from three levels. At the dataflow abstraction level, we apply the Einstein Summation on the sparse fiber tree data structure to model the uni ed execution flow of general SpTA as joining and merging the fiber tree. At the instruction set architecture (ISA) level, a general SpTA ISA is proposed based on the execution flow. It includes different types of instructions for dense and sparse data, achieving flexibility and efficiency at the instruction level. At the architecture level, an instruction-driven architecture consisting of configurable and high-performance function units is designed, supporting the flexible and ef- efficient ISA. Evaluations show that FEASTA has 5.40× geomean energy efficiency improvements compared to GPU among various workloads. FEASTA delivers 1.47× and 3.19× higher performance on sparse matrix multiplication kernels compared to state-of-the-art sparse matrix accelerator and CPU extension. Across diverse kernels, FEASTA achieves 1.69-12.70× energy efficiency over existing architectures.

## 中文摘要

近年来，稀疏张量代数（SpTA）在机器学习中发挥着越来越重要的作用。然而，由于 SpTA 的非结构化稀疏性，通用处理器（如 GPU 和 CPU）因硬件资源利用率不足而效率低下。稀疏核心加速器针对特定任务进行了优化，但其专用的处理单元和数据通路无法有效支持具有不同数据流和不同稀疏性的其他 SpTA 任务，导致性能下降。本文提出 FEASTA，一个面向稀疏张量代数的灵活高效加速器。为了高效处理具有各种稀疏性的通用 SpTA 任务，我们从三个层次精心设计了 FEASTA。在数据流抽象层次，我们在稀疏纤维树（fiber tree）数据结构上应用爱因斯坦求和（Einstein Summation），将通用 SpTA 的统一执行流建模为纤维树的连接（joining）与合并（merging）。在指令集架构（ISA）层次，基于该执行流提出了一种通用的 SpTA ISA，它包含面向稠密数据和稀疏数据的不同类型指令，在指令层次实现了灵活性与效率。在架构层次，设计了一种由可配置的高性能功能单元组成的指令驱动架构，以支持灵活且高效的 ISA。评估表明，在各类工作负载下，FEASTA 相比 GPU 取得了 5.40× 的几何平均能效提升。在稀疏矩阵乘法核心上，FEASTA 相比最先进的稀疏矩阵加速器和 CPU 扩展分别实现了 1.47× 和 3.19× 的性能提升。在多样化的核心上，FEASTA 相比现有架构实现了 1.69-12.70× 的能效。

## 英文关键词

Sparse Computation ; Tensor Algebra ; Instruction Set Architecture ; Hardware Accelerator

## 中文关键词

稀疏计算；张量代数；指令集架构；硬件加速器

[返回 Session 7A](index.md) · [ASPLOS 2024 主页](../index.md)