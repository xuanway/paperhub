---
title: "Optimizing Quantum Fourier Transformation (QFT) Kernels for Modern NISQ and FT Architectures"
description: "SC 2024 · Quantum and Approximate Computing I · 面向现代 NISQ 与 FT 架构的量子傅里叶变换（QFT）核优化"
tags:
  - "SC2024"
  - "Post-Moore Computing"
  - "Quantum Computing"
---

# Optimizing Quantum Fourier Transformation (QFT) Kernels for Modern NISQ and FT Architectures

**中文标题：** 面向现代 NISQ 与 FT 架构的量子傅里叶变换（QFT）核优化

**所属 Session：** [Quantum and Approximate Computing I](index.md) · [SC 2024](../index.md)

**作者：** Yuwei Jin, Xiangyu Gao, Minghao Guo, Henry Chen, Fei Hua, Chi Zhang, Eddy Z. Zhang

**来源：** SC 2024，pp. 1067–1081；[DOI](https://doi.org/10.1109/SC41406.2024.00074)

## 英文摘要

Rapid development in quantum computing leads to the appearance of several quantum applications. Quantum Fourier Transformation (QFT) sits at the heart of many of these applications. Existing work leverages SAT solver or heuristics to generate a hardware-compliant circuit for QFT by inserting SWAP gates to remap logical qubits to physical qubits. However, they might face problems such as long compilation time due to the huge search space for SAT solver or suboptimal outcome in terms of the number of cycles to finish all gate operations. In this paper, we propose a domain-specific hardware mapping approach for QFT. We unify our insight of relaxed ordering and unit exploration in QFT to search for a qubit mapping solution with the help of program synthesis tools. Our method is the first one that guarantees linear-depth QFT circuits for Google Sycamore, IBM heavy-hex, and the lattice surgery, with respect to the number of qubits. Compared with state-of-the-art approaches, our method can save up to 53% in SWAP gate and 92% in depth.

## 中文摘要

量子计算的快速发展导致若干量子应用的出现。量子傅里叶变换（QFT）是其中许多应用的核心。现有工作利用 SAT 求解器或启发式方法，通过插入 SWAP 门将逻辑量子比特重映射到物理量子比特，从而为 QFT 生成硬件兼容的电路。然而，它们可能面临诸如 SAT 求解器因搜索空间巨大而导致编译时间长，或在完成所有门操作的周期数方面结果次优等问题。在本文中，我们提出一种针对 QFT 的领域特定硬件映射方法。我们将对 QFT 中松弛排序和单元探索的洞见统一起来，借助程序综合工具搜索量子比特映射解。我们的方法是首个针对 Google Sycamore、IBM heavy-hex 和晶格手术，在量子比特数量上保证线性深度 QFT 电路的方法。与最先进方法相比，我们的方法最多可节省 53% 的 SWAP 门和 92% 的深度。

## 英文关键词

Qubit Mapping; Quantum Fourier Transform (QFT); Program Synthesis; IBM Heavy-hex; Google Sycamore; Lattice Surgery

## 中文关键词

量子比特映射；量子傅里叶变换（QFT）；程序综合；IBM Heavy-hex；Google Sycamore；晶格手术

[返回 Quantum and Approximate Computing I](index.md) · [SC 2024 主页](../index.md)
