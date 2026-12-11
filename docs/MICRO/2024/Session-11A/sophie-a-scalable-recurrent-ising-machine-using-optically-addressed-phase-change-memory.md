---
title: "SOPHIE: A Scalable Recurrent Ising Machine Using Optically Addressed Phase Change Memory"
description: "MICRO 2024 · Session 11A · SOPHIE：基于光寻址相变存储器的可扩展循环伊辛机"
tags:
  - "MICRO2024"
  - "Optical Computing"
  - "Phase Change Memory"
  - "Ising Machine"
---

# SOPHIE: A Scalable Recurrent Ising Machine Using Optically Addressed Phase Change Memory

**中文标题：** SOPHIE：基于光寻址相变存储器的可扩展循环伊辛机

**所属 Session：** [Session 11A](index.md) · [MICRO 2024](../index.md)

**作者：** Guowei Yang, Sina Karimi, Carlos A. Ríos Ocampo, Ayse K. Coskun, Ajay Joshi

**来源：** MICRO 2024，pp. 1548–1561；[DOI](https://doi.org/10.1109/MICRO61859.2024.00113)

## 英文摘要

Ising problems are nondeterministic-polynomial-hard (NP-hard) problems prevalent in various domains, such as statistical physics, circuit design, and machine learning. They pose significant challenges for traditional algorithms and architectures. Researchers have recently developed nature-inspired Ising machines to tackle these optimization problems efficiently. Many optimization problems can be mapped to the Ising model, and physical laws will drive the Ising machine towards the solution. However, existing Ising machines suffer from scalability issues, i.e., performance drops when problem sizes exceed their physical capacity. In this paper, we propose SOPHIE, a Scalable OPtical pHase-change memory (OPCM) based Ising Engine. SOPHIE integrates architectural, algorithmic, and device optimizations to address scalability challenges in Ising machines. We architect SOPHIE using 2.5D integration, where we integrate a controller chiplet, a DRAM chiplet, laser sources, and multiple OPCM chiplets. SOPHIE utilizes OPCMs to perform matrix-vector multiplications efficiently. Our symmetric tile mapping at the architecture level reduces approximately half of the OPCM array area, enhancing the scalability of SOPHIE. We use algorithmic optimizations to efficiently handle large problems that cannot fit within hardware constraints. Specifically, we adopt a symmetric local update technique and a stochastic global synchronization strategy. These two algorithmic approaches decompose large problems into isolated tiles, reduce computation requirements, and minimize communication in SOPHIE. We apply device-level optimizations to adapt the modified algorithm. These device-level optimizations include employing bi-directional OPCM arrays and dual-precision analog-to-digital converters. SOPHIE is 3× faster than the state-of-the-art photonic Ising machines on small graphs and 125× faster than the FPGA-based designs on large problems. SOPHIE alleviates the hardware capacity constraints, offering a scalable and efficient alternative for solving Ising problems.

## 中文摘要

伊辛问题是在统计物理、电路设计与机器学习等诸多领域中普遍存在的非确定性多项式难（NP 难）问题，对传统算法与架构构成重大挑战。研究者近来开发了受自然启发的伊辛机，以高效求解这类优化问题。许多优化问题都可映射到伊辛模型，物理规律会驱动伊辛机趋向解。然而，现有伊辛机存在可扩展性问题，即当问题规模超出其物理容量时性能会下降。本文提出 SOPHIE——一个基于光寻址相变存储器（OPCM）的可扩展伊辛引擎。SOPHIE 融合架构、算法与器件层面的优化，以应对伊辛机的可扩展性挑战。我们采用 2.5D 集成构建 SOPHIE，集成一个控制器芯粒、一个 DRAM 芯粒、激光源与多个 OPCM 芯粒。SOPHIE 利用 OPCM 高效执行矩阵—向量乘法。我们在架构层面采用对称瓦片映射，减少约一半的 OPCM 阵列面积，从而增强 SOPHIE 的可扩展性。我们通过算法优化高效处理无法容纳于硬件约束的大规模问题，具体采用对称局部更新技术与随机全局同步策略。这两种算法途径把大问题分解为孤立瓦片、降低计算需求，并最小化 SOPHIE 中的通信。我们还应用器件层面优化以适配修改后的算法，包括采用双向 OPCM 阵列与双精度模数转换器。SOPHIE 在小图上比最先进的光子伊辛机快 3×，在大问题上比基于 FPGA 的设计快 125×。SOPHIE 缓解了硬件容量约束，为求解伊辛问题提供了可扩展且高效的替代方案。

## 英文关键词

optical computing; phase change memory; Ising machine; processing-in-memory

## 中文关键词

光计算；相变存储器；伊辛机；存内处理

[返回 Session 11A](index.md) · [MICRO 2024 主页](../index.md)
