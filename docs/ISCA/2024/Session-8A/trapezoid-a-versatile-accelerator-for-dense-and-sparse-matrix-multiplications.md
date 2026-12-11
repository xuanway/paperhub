---
title: "Trapezoid: A Versatile Accelerator for Dense and Sparse Matrix Multiplications"
description: "ISCA 2024 · Session 8A · Trapezoid：面向稠密与稀疏矩阵乘法的通用加速器"
tags:
  - "ISCA2024"
  - "Sparsity"
  - "Matrix Multiplication"
  - "Accelerator"
---

# Trapezoid: A Versatile Accelerator for Dense and Sparse Matrix Multiplications

**中文标题：** Trapezoid：面向稠密与稀疏矩阵乘法的通用加速器

**所属 Session：** [Session 8A](index.md) · [ISCA 2024](../index.md)

**作者：** Yifan Yang, Joel S. Emer, Daniel Sanchez

**来源：** ISCA 2024，pp. 931–945；[DOI](https://doi.org/10.1109/ISCA59077.2024.00072)

## 英文摘要

Accelerating matrix multiplication is crucial to achieve high performance in many application domains, including neural networks, graph analytics, and scientific computing. These applications process matrices with a wide range of sparsities, from completely dense to highly sparse. Ideally, a single accelerator should handle matrices of all sparsity levels well. However, prior matrix multiplication accelerators each target a limited range of sparsity levels. We present Trapezoid, a versatile accelerator that performs matrix multiplication across all sparsity levels effectively. Trapezoid builds on a 2D spatial array design, which excels at dense matrix multiplication, and extends it with new hardware mechanisms that let it handle sparse inputs. We present a novel inner-product-based dataflow with a multi-fiber intersection unit that handles mildly sparse matrices. Furthermore, novel Gustavson-based dataflows and a multi-level memory hierarchy enable high performance on highly sparse matrices. Trapezoid's hardware extensions are reused across dataflows to minimize area overheads. We evaluate Trapezoid on a broad range of dense and sparse matrix multiplication workloads. Trapezoid has gmean 19.7×, 4.3×, and 2.9× better performance/area than TPU, SIGMA, and Flexagon, prior state-of-the-art accelerators that target dense, mildly sparse, and highly sparse matrices, respectively.

## 中文摘要

加速矩阵乘法（matrix multiplication）对于在众多应用领域中实现高性能而言是至关重要的，这些领域包括神经网络（neural network）、图分析（graph analytics）以及科学计算（scientific computing）。这些应用所处理的矩阵具有很宽的稀疏度（sparsity）范围，其跨度从完全稠密（completely dense）一直到高度稀疏（highly sparse）。理想情况下，单个加速器就应当能够很好地处理所有稀疏度级别的矩阵。然而，此前的各个矩阵乘法加速器都只针对有限的稀疏度范围。我们提出 Trapezoid，这是一种能够在所有稀疏度级别上有效地执行矩阵乘法的通用（versatile）加速器。Trapezoid 建立在擅长稠密矩阵乘法的二维空间阵列（2D spatial array）设计之上，并以新的硬件机制对其加以扩展，使其能够处理稀疏输入。我们提出了一种新颖的基于内积（inner-product）的数据流，配以一个多纤维（multi-fiber）求交单元（intersection unit），用以处理轻度稀疏（mildly sparse）的矩阵。此外，新颖的基于 Gustavson 的数据流以及多级存储层次结构（multi-level memory hierarchy）使得在高度稀疏的矩阵上也能获得高性能。Trapezoid 的硬件扩展在不同数据流之间被复用，从而将面积开销（area overhead）降到最低。我们在范围广泛的稠密与稀疏矩阵乘法工作负载上对 Trapezoid 进行了评估。与分别针对稠密、轻度稀疏和高度稀疏矩阵的先前最先进（state-of-the-art）加速器 TPU、SIGMA 和 Flexagon 相比，Trapezoid 的性能/面积比（performance/area）的几何平均（gmean）分别高出 19.7×、4.3× 和 2.9×。

## 英文关键词

Sparsity; Matrix Multiplication; Accelerator; Dataflow

## 中文关键词

稀疏性；矩阵乘法；加速器；数据流

[返回 Session 8A](index.md) · [ISCA 2024 主页](../index.md)
