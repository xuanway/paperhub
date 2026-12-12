---
title: "Scaling Molecular Dynamics with ab initio Accuracy to 149 Nanoseconds per Day"
description: "SC 2024 · Advanced Computational Methods and Architectures · 将具有第一性原理精度的分子动力学扩展至每天 149 纳秒"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Graph Algorithms"
---

# Scaling Molecular Dynamics with ab initio Accuracy to 149 Nanoseconds per Day

**中文标题：** 将具有第一性原理精度的分子动力学扩展至每天 149 纳秒

**所属 Session：** [Advanced Computational Methods and Architectures](index.md) · [SC 2024](../index.md)

**作者：** Jianxiong Li, Boyang Li, Zhuoqiang Guo, Mingzhen Li, Enji Li, Lijun Liu, Guojun Yuan, Zhan Wang, Guangming Tan, Weile Jia

**来源：** SC 2024，pp. 437–451；[DOI](https://doi.org/10.1109/SC41406.2024.00036)

## 英文摘要

Physical phenomena such as chemical reactions, bond breaking, and phase transition require molecular dynamics (MD) simulation with ab initio accuracy ranging from milliseconds to microseconds. However, previous state-of-the-art neural network based MD packages such as DeePMD-kit can only reach 4.7 nanoseconds per day on the Fugaku supercomputer. In this paper, we present a novel node-based parallelization scheme to reduce communication by 81%, then optimize the computationally intensive kernels with sve-gemm and mixed precision. Finally, we implement intra-node load balance to further improve the scalability. Numerical results on the Fugaku supercomputer show that our work has significantly improved the time-to-solution of the DeePMD-kit by a factor of 31.7x, reaching 149 nanoseconds per day on 12,000 computing nodes. This work has opened the door for millisecond simulation with ab initio accuracy within one week for the first time.

## 中文摘要

化学反应、键断裂和相变等物理现象需要具有第一性原理（ab initio）精度的分子动力学（MD）模拟，其时间跨度从毫秒到微秒不等。然而，此前最先进的基于神经网络的 MD 软件包（如 DeePMD-kit）在 Fugaku 超级计算机上每天只能达到 4.7 纳秒。本文提出一种新颖的基于节点的并行化方案，将通信量降低 81%，然后利用 sve-gemm 和混合精度优化计算密集型内核。最后，我们实现了节点内负载均衡，以进一步提升可扩展性。在 Fugaku 超级计算机上的数值结果表明，我们的工作将 DeePMD-kit 的求解时间显著缩短了 31.7 倍，在 12,000 个计算节点上达到每天 149 纳秒。这项工作首次为在一周之内完成毫秒级的第一性原理精度模拟打开了大门。

## 英文关键词

High Performance Computing, Molecular Dynamics, LAMMPS, Computational Science, DeePMD-kit

## 中文关键词

高性能计算；分子动力学；LAMMPS；计算科学；DeePMD-kit

[返回 Advanced Computational Methods and Architectures](index.md) · [SC 2024 主页](../index.md)
