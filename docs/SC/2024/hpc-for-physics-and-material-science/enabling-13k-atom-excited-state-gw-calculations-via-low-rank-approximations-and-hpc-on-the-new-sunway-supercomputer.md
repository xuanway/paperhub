---
title: "Enabling 13K-Atom Excited-State GW Calculations via Low-Rank Approximations and HPC on the New Sunway Supercomputer"
description: "SC 2024 · HPC for Physics and Material Science · 在新一代神威超级计算机上通过低秩近似与高性能计算实现 13K 原子激发态 GW 计算"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Modeling and Simulation"
---

# Enabling 13K-Atom Excited-State GW Calculations via Low-Rank Approximations and HPC on the New Sunway Supercomputer

**中文标题：** 在新一代神威超级计算机上通过低秩近似与高性能计算实现 13K 原子激发态 GW 计算

**所属 Session：** [HPC for Physics and Material Science](index.md) · [SC 2024](../index.md)

**作者：** Wentiao Wu, Zhengbang Zhou, Qingcai Jiang, Junwei Feng, Xinming Qin, Huanhuan Ma, Zhenwei Cao, Junshi Chen, Sheng Chen, Xinyong Meng, Bingkun Hou, Yuanfan Xiong, Linhao Wang, Yixuan Sun, Hong An, Jinlong Yang, Wei Hu

**来源：** SC 2024，pp. 961–974；[DOI](https://doi.org/10.1109/SC41406.2024.00067)

## 英文摘要

GW approximation is a powerful approach to accurately describe the excited-state of semiconductors. However, GW incurs high computational cost O(N 4) and large memory usage O(N 3), limiting its applications to thousands of (2,742) atoms even on leadership supercomputers. Herein we present a massively parallel implementation of accurate and efficient cubic-scaling plane-wave GW calculations by using low-rank approximations and high-performance computing on leadership supercomputers. By using a series of low rank approximations, we can reduce the expensive GW calculations to the cubic-scaling computational cost O(N 3) and quadratic memory usage O(N 2). With the help of parallel and communication optimization, the plane-wave GW calculations gain an overall speedup of over 70x and efficiently scale up to 13,824 atoms within a few minutes using 449,280 cores on new Sunway supercomputer. This accomplishment paves the way for excited-state quantum mechanical material simulations at mesoscopic scale (10K atoms) and for the design of next-generation semiconductor devices.

## 中文摘要

GW 近似是精确描述半导体激发态的强有力方法。然而，GW 带来 O(N 4) 的高计算成本和 O(N 3) 的大内存占用，即使在顶级超级计算机上也仅限于数千个（2,742 个）原子。在此，我们通过在顶级超级计算机上使用低秩近似和高性能计算，给出了一种精确高效的立方标度平面波 GW 计算的大规模并行实现。通过使用一系列低秩近似，我们可以将昂贵的 GW 计算降低到立方标度计算成本 O(N 3) 和二次内存占用 O(N 2)。借助并行与通信优化，平面波 GW 计算获得了超过 70 倍的整体加速，并在新一代神威超级计算机上使用 449,280 个核，在几分钟内高效扩展到 13,824 个原子。这一成果为介观尺度（10K 原子）的激发态量子力学材料模拟以及下一代半导体器件的设计铺平了道路。

## 英文关键词

First-principles calculations, ab initio electronic structures, excited-state GW calculations, low rank approximations, high performance computing, new Sunway supercomputer, complex system material simulations, next-generation semiconductor devices

## 中文关键词

第一性原理计算；从头算电子结构；激发态 GW 计算；低秩近似；高性能计算；新一代神威超级计算机；复杂体系材料模拟；下一代半导体器件

[返回 HPC for Physics and Material Science](index.md) · [SC 2024 主页](../index.md)
