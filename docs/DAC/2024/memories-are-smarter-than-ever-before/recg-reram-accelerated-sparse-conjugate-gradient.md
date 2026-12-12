---
title: "ReCG: ReRAM-Accelerated Sparse Conjugate Gradient"
description: "DAC 2024 · Memories Are Smarter than Ever Before · ReCG：ReRAM 加速的稀疏共轭梯度求解"
tags:
  - "DAC2024"
  - "Sparse Conjugate Gradient"
  - "Processing-in-memory"
  - "ReRAM"
---

# ReCG: ReRAM-Accelerated Sparse Conjugate Gradient

**中文标题：** ReCG：ReRAM 加速的稀疏共轭梯度求解

**所属 Session：** [Memories Are Smarter than Ever Before](index.md) · [DAC 2024](../index.md)

**作者：** Mingjia Fan, Xiaoming Chen, Dechuang Yang, Zhou Jin, Weifeng Liu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a269；[DOI](https://doi.org/10.1145/3649329.3656515)

## 英文摘要

Solving sparse linear systems is crucial in scientific computing. Sparse Conjugate Gradient (CG) is one of the most well-known iterative solvers with high efficiency and low storage requirements. However, the performance of sparse CG solvers implemented on storage-compute separated architectures is greatly limited by the irregular memory access and the large amount of data transmission. In this paper, we propose a processing-in-memory (PIM) architecture, ReCG, based on the resistive random-access memory (ReRAM) to accelerate sparse CG solvers. The design of ReCG faces three major challenges: (1) how to make complex sparse CG more suitable for acceleration with ReRAM-based architecture, (2) how to map sparse and irregular operations to regular crossbars that are more suitable for dense operations, and (3) how to coordinate the dataflow among hardware units to minimize the impact of the poor write endurance of ReRAMs on CG acceleration. To address these challenges, we (1) classify the kernels of sparse CG by exploring the commonality of operations and design a flexible and dedicated architecture, (2) efficiently implement the sparse and irregular operations by utilizing both content-addressable memory (CAM) and multiply-and-accumulate (MAC) crossbars, and (3) develop a novel scheduling strategy for the dataflow. The experimental results show that ReCG improves the performance by up to three, one and one order of magnitude compared with PETSc on CPU and GPU and CALLIPEPLA on FPGA, respectively, and the energy consumption is reduced by up to two, two and one order of magnitude.

## 中文摘要

求解稀疏线性系统在科学计算中至关重要。稀疏共轭梯度（CG）是最著名的迭代求解器之一，具有高效率和低存储需求的特点。然而，在存算分离架构上实现的稀疏 CG 求解器，其性能受到不规则内存访问和大量数据传输的严重限制。本文提出一种基于阻变随机存取存储器（ReRAM）的存内计算（PIM）架构 ReCG，用于加速稀疏 CG 求解器。ReCG 的设计面临三大挑战：（1）如何使复杂的稀疏 CG 更适合用基于 ReRAM 的架构加速；（2）如何将稀疏且不规则的操作映射到更适合稠密操作的规则交叉阵列上；（3）如何协调各硬件单元之间的数据流，以将 ReRAM 写入耐久性较差的负面影响降至最低。为应对这些挑战，我们（1）通过探索操作的共性对稀疏 CG 的内核进行分类，并设计灵活且专用的架构；（2）同时利用内容可寻址存储器（CAM）与乘加（MAC）交叉阵列，高效实现稀疏且不规则的操作；（3）为数据流开发一种新颖的调度策略。实验结果表明，与 CPU 和 GPU 上的 PETSc 以及 FPGA 上的 CALLIPEPLA 相比，ReCG 分别将性能提升至多三个、一个和一个数量级，并将能耗降低至多两个、两个和一个数量级。

## 英文关键词

Sparse Conjugate Gradient ; Processing-in-memory ; ReRAM ; Iterative Solver ; Sparse Linear Algebra

## 中文关键词

稀疏共轭梯度；存内计算；ReRAM；迭代求解器；稀疏线性代数

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
