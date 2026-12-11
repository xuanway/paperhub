---
title: "Multi-Issue Butterfly Architecture for Sparse Convex Quadratic Programming"
description: "MICRO 2024 · Session 11B · 面向稀疏凸二次规划的多发射蝶形架构"
tags:
  - "MICRO2024"
  - "Convex Optimization"
  - "Quadratic Programming"
  - "FPGA"
---

# Multi-Issue Butterfly Architecture for Sparse Convex Quadratic Programming

**中文标题：** 面向稀疏凸二次规划的多发射蝶形架构

**所属 Session：** [Session 11B](index.md) · [MICRO 2024](../index.md)

**作者：** Maolin Wang, Ian McInerney, Bartolomeo Stellato, Fengbin Tu, Stephen Boyd, Hayden Kwok-Hay So, Kwang-Ting Cheng

**来源：** MICRO 2024，pp. 1574–1587；[DOI](https://doi.org/10.1109/MICRO61859.2024.00115)

## 英文摘要

Convex quadratic optimization solvers are extensively utilized in various domains; however, achieving optimal performance in diverse situations remains a significant challenge due to the sparse nature of objective and constraint matrices. General-purpose architectures struggle with hardware utilization when performing critical sparse matrix operations, such as factorization and multiplication. To address this issue, we introduce a pipelined spatial architecture, Multi-Issue Butterfly (MIB), which supports all primitive scalar, vector, and matrix operations required by the Alternating Direction Method of Multipliers (ADMM) based solver algorithm. The proposed architecture features a butterfly computational network with innovative working modes for each node, controlled by runtime instructions. We developed a companion scheduling method for matrix operations based on their sparsity patterns. For factorization, an elimination tree guides the network instructions reordering to avoid data hazards caused by computation dependencies. For matrix-vector multiplication, data prefetching resolves structural hazards caused by read and write conflicts to register files. Instructions without hazards are issued simultaneously to increase pipeline throughput and function unit utilization. We evaluate the proposed architecture using FPGA prototypes, representing the first fully FPGA-based generic QP solver. Our assessment includes extensive performance and efficiency benchmarks across 100 QP problems from five application domains. Compared to the same algorithm variation running on CPU backends, our prototype achieves a geometric mean of 30.5× end-to-end speedup, 127.0× greater energy efficiency, and 16.5× less runtime jitter. In comparison to GPU backends, the prototype attains a geometric mean of 4.3× faster end-to-end speedup, 21.7× higher energy efficiency, and 33.4× less runtime jitter.

## 中文摘要

凸二次优化求解器被广泛用于各个领域；然而，由于目标矩阵与约束矩阵的稀疏特性，在多样情形下达到最优性能仍是一项重大挑战。通用架构在执行分解、乘法等关键稀疏矩阵运算时，硬件利用率往往不佳。为解决该问题，我们提出一种流水线式空间架构——多发射蝶形（Multi-Issue Butterfly，MIB），它支持基于交替方向乘子法（ADMM）的求解算法所需的全部标量、向量与矩阵基本运算。该架构以蝶形计算网络为核心，其每个节点具备由运行时指令控制的新颖工作模式。我们针对矩阵运算的稀疏模式开发了配套调度方法：对分解运算，用消去树指导网络指令重排，以避免计算依赖引起的数据冒险；对矩阵—向量乘法，用数据预取化解因读写冲突导致的寄存器文件结构冒险。无冒险的指令被同时发射，以提升流水线吞吐与功能单元利用率。我们使用 FPGA 原型评估该架构，这是首个完全基于 FPGA 的通用二次规划（QP）求解器。评估涵盖来自五个应用领域的 100 个 QP 问题的广泛性能与效率基准。相比在 CPU 后端运行同一算法变体，我们的原型取得几何平均 30.5× 的端到端加速、127.0× 的更高能效以及 16.5× 更小的运行时抖动。相比 GPU 后端，原型取得几何平均 4.3× 更快的端到端加速、21.7× 更高的能效与 33.4× 更小的运行时抖动。

## 英文关键词

convex optimization; quadratic programming; out-of-order instruction issue; FPGA

## 中文关键词

凸优化；二次规划；乱序指令发射；FPGA

[返回 Session 11B](index.md) · [MICRO 2024 主页](../index.md)
