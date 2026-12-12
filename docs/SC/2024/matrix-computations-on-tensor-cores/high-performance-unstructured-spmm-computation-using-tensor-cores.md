---
title: "High-Performance Unstructured SpMM Computation Using Tensor Cores"
description: "SC 2024 · Matrix Computations on Tensor Cores · 使用张量核心的高性能非结构化 SpMM 计算"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# High-Performance Unstructured SpMM Computation Using Tensor Cores

**中文标题：** 使用张量核心的高性能非结构化 SpMM 计算

**所属 Session：** [Matrix Computations on Tensor Cores](index.md) · [SC 2024](../index.md)

**作者：** Patrik Okanovic, Grzegorz Kwasniewski, Paolo S. Labini, Maciej Besta, Flavio Vella, Torsten Hoefler PERFORMANCE ANALYSIS

**来源：** SC 2024，pp. 856–869；[DOI](https://doi.org/10.1109/SC41406.2024.00060)

## 英文摘要

High-performance sparse matrix–matrix (SpMM) multiplication is paramount for science and industry, as the ever-increasing sizes of data prohibit using dense data structures. Yet, existing hardware, such as Tensor Cores (TC), is ill-suited for SpMM, as it imposes strict constraints on data structures that cannot be met by unstructured sparsity found in many applications. To address this, we introduce (S)parse (Ma)trix Matrix (T)ensor Core-accelerated (SMaT): a novel SpMM library that utilizes TCs for unstructured sparse matrices. Our block-sparse library leverages the low-level CUDA MMA (matrix-matrix-accumulate) API, maximizing the performance offered by modern GPUs. Algorithmic optimizations such as sparse matrix permutation, further improve performance by minimizing the number of non-zero blocks. The evaluation on NVIDIA A100 shows that SMaT outperforms SotA libraries (DASP, cuSPARSE, and Magicube) by up to 125x (on average 2.6x). SMaT can be used to accelerate many workloads in scientific computing, large model training, inference, and others.

## 中文摘要

高性能稀疏矩阵–矩阵乘法（SpMM）对科学与工业至关重要，因为不断增长的数据规模使得无法使用稠密数据结构。然而，现有硬件（如张量核心（TC））并不适合 SpMM，因为它对数据结构施加了严格约束，而许多应用中的非结构化稀疏无法满足这些约束。为此，我们提出 SMaT（(S)parse (Ma)trix Matrix (T)ensor Core-accelerated）：一个利用 TC 处理非结构化稀疏矩阵的新颖 SpMM 库。我们的块稀疏库利用底层 CUDA MMA（矩阵-矩阵-累加）API，最大化现代 GPU 所能提供的性能。稀疏矩阵置换等算法优化进一步通过最小化非零块的数量来提升性能。在 NVIDIA A100 上的评估表明，SMaT 相比最先进库（DASP、cuSPARSE 和 Magicube）最高快 125×（平均 2.6×）。SMaT 可用于加速科学计算、大模型训练、推理等众多工作负载。

## 英文关键词

Mathematics of computing, SpMM, Matrix Multiplication, Tensor Cores

## 中文关键词

计算数学；SpMM；矩阵乘法；张量核心

[返回 Matrix Computations on Tensor Cores](index.md) · [SC 2024 主页](../index.md)
