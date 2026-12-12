---
title: "DySpMM: From Fix to Dynamic for Sparse Matrix-Matrix Multiplication Accelerators"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · DySpMM：稀疏矩阵乘法加速器从固定配置走向动态设计"
tags:
  - "DAC2024"
  - "Sparse Matrix-Matrix Multiplication (SpMM)"
  - "FPGA Accelerator"
  - "Dynamic Dataflow"
---

# DySpMM: From Fix to Dynamic for Sparse Matrix-Matrix Multiplication Accelerators

**中文标题：** DySpMM：稀疏矩阵乘法加速器从固定配置走向动态设计

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Hongyi Wang, Kai Zhong, Haoyu Zhang, Shulin Zeng, Zhenhua Zhu, Xinhao Yang, Shuang Wang, Guohao Dai, Huazhong Yang, Yu Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a96；[DOI](https://doi.org/10.1145/3649329.3657362)

## 英文摘要

Sparse Matrix-Matrix Multiplication (SpMM) is one of the key operators in many fields, showing dynamic features in terms of sparsity, element distribution, and data dependency. Previous studies have proposed FPGA-based SpMM accelerators with fixed configurations of on-chip dataflow, leaving three major challenges unsolved: 1) Partitioning matrices with the fixed sub-matrix size to fit limited on-chip buffer on FPGA leads to performance loss because the optimal sub-matrix size to minimize memory access varies with dynamic sparsity. 2) The fixed row-wise allocation scheme of sparse elements in streaming architecture leads to unbalanced workloads because of dynamic element distribution across sparse matrix rows. 3) Read-after-write (RAW) hazard caused by floating-point adder makes the elements in one row cannot be processed consecutively. Architectures with fixed execution order rely on time-consuming pre-processing to deal with dynamic data dependency. Motivated by the observation that fixed configurations lead to performance loss, we propose DySpMM by introducing the dynamic design methodology to SpMM architectures. The configurable data distributor is introduced to enable dynamic sub-matrix size, achieving up to 3.79× less memory access amount. The element-wise allocator is designed for dynamic workload balance, improving utilization up to 3.74×. The interleaved reorder unit is proposed to reorder the elements and dynamically avoid RAW hazards at runtime, avoiding time-consuming pre-processing. We implement DySpMM on U280 ∗Both authors contributed equally to this research. †Corresponding authors.

## 中文摘要

稀疏矩阵乘法（SpMM）是众多领域中的关键算子之一，在稀疏性、元素分布和数据依赖方面呈现出动态特征。既有研究提出了采用固定片上数据流配置的基于 FPGA 的 SpMM 加速器，但仍有三大挑战未获解决：1）采用固定子矩阵尺寸划分矩阵以适配 FPGA 有限的片上缓冲区，会带来性能损失，因为最小化内存访问的最优子矩阵尺寸会随动态稀疏性而变化。2）流式架构中固定的稀疏元素按行分配方案会导致负载不均衡，因为稀疏矩阵各行之间的元素分布是动态变化的。3）浮点加法器引起的写后读（RAW）冒险使得同一行内的元素无法被连续处理。采用固定执行顺序的架构依赖耗时的预处理来应对动态数据依赖。受“固定配置导致性能损失”这一观察启发，我们提出 DySpMM，将动态设计方法学引入 SpMM 架构。所引入的可配置数据分发器实现了动态子矩阵尺寸，将内存访问量最多减少 3.79×。所设计的逐元素分配器实现动态负载均衡，将利用率最多提升 3.74×。所提出的交错重排序单元对元素进行重排序，在运行时动态规避 RAW 冒险，从而避免了耗时的预处理。我们在 U280 上实现了 DySpMM。∗两位作者对本文贡献相同。†通讯作者。

## 英文关键词

Sparse Matrix-Matrix Multiplication (SpMM) ; FPGA Accelerator ; Dynamic Dataflow ; Read-After-Write Hazard ; Workload Balance

## 中文关键词

稀疏矩阵乘法（SpMM）；FPGA 加速器；动态数据流；写后读冒险；负载均衡

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
