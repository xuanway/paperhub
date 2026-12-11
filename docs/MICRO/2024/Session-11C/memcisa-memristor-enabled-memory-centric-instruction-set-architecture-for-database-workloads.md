---
title: "MeMCISA: Memristor-enabled Memory-Centric Instruction-Set Architecture for Database Workloads"
description: "MICRO 2024 · Session 11C · MeMCISA：面向数据库工作负载的忆阻器使能内存中心指令集架构"
tags:
  - "MICRO2024"
  - "Processing-in-Memory"
  - "Database Systems"
  - "Instruction-Set Architecture"
---

# MeMCISA: Memristor-enabled Memory-Centric Instruction-Set Architecture for Database Workloads

**中文标题：** MeMCISA：面向数据库工作负载的忆阻器使能内存中心指令集架构

**所属 Session：** [Session 11C](index.md) · [MICRO 2024](../index.md)

**作者：** Yihang Zhu, Lei Cai, Lianfeng Yu, Anjunyi Fan, Longhao Yan, Zhaokun Jing, Bonan Yan, Pek Jun Tiw, Yuqi Li, Yaoyu Tao, Yuchao Yang

**来源：** MICRO 2024，pp. 1678–1692；[DOI](https://doi.org/10.1109/MICRO61859.2024.00122)

## 英文摘要

The exponential growth of data exerts great pressure on hardware design for database systems. Memory-centric computing (MCC) architecture, which enable compute capabilities near or inside memory storage, demonstrate great potential in enhancing the efficiency of database operations with higher compute parallelism and reduced data movements. However, existing MCC architecture mainly focus on artificial intelligence (AI) computations and those designed for database applications can only run a limited number of standalone queries such as SORT or JOIN, lacking efficient support for increasingly diverse and complex database workloads. For example, realizing a commercial recommendation engine on database requires supporting workloads including but not limited to vector aggregation, convolution or N-hop neighborhoods computing, etc. In this work, we develop a memristor-enabled memory-centric instruction-set architecture (MeMCISA) aiming to efficiently accelerate versatile workloads in modern database systems. MeMCISA features scalable multi-bank memristor-based storage organization with near-memory circuitries and caches in banks. An out-of-order (OoO) scheduling scheme is designed for MeMCISA based on a vector instruction set with four types of instructions (bit-level, element-level, vector-level, and control-level), combining memristor-enabled in-memory computing and near-memory computing to efficiently run workloads with varying computational kernels and data sizes. MeMCISA can support parallel instruction executions across different memristor banks as well as different hardware modules within a memristor bank. Furthermore, we develop data dependency handling mechanisms to support vector dependency scenarios in MeMCISA that do not exist in conventional scalar-based instruction sets. A prototype MeMCISA is implemented based on a 40nm CMOS technology with necessary peripheral hardware including instruction buffer and instruction scheduler. To accurately study MeMCISA performance in real-world database systems, a software-hardware co-designed framework integrating reconfigurable MeMCISA prototype is created that can support end-to-end simulations for database workloads starting from raw software codes. Based on this framework, we evaluate MeMCISA performance with standalone database queries as well as complex database workloads from representative benchmarks including Unibench, neural collaborative filtering (NCF), and ResNet-18. Simulation results demonstrate that MeMCISA achieves up to 41.84× ～ 1767.70× in speed compared to general-purpose processors (CPUs/GPUs).

## 中文摘要

数据的指数级增长给数据库系统的硬件设计带来巨大压力。以内存为中心的计算（MCC）架构能够在存储附近或内部提供计算能力，凭借更高的计算并行度与更少的数据移动，在提升数据库运算效率方面展现出巨大潜力。然而，现有 MCC 架构主要面向人工智能（AI）计算，而为数据库应用设计的架构只能运行数量有限的独立查询（例如 SORT 或 JOIN），缺乏对日益多样且复杂的数据库工作负载的高效支持。例如，在数据库上实现一个商用推荐引擎，就需要支持包括但不限于向量聚合、卷积或 N 跳邻域计算等工作负载。本工作开发了一种忆阻器使能的以内存为中心指令集架构（MeMCISA），旨在高效加速现代数据库系统中的多样化工作负载。MeMCISA 采用可扩展的多 bank 忆阻器存储组织，并在各 bank 内配备近存电路与缓存。MeMCISA 设计了乱序（OoO）调度方案，其基于包含四类指令（比特级、元素级、向量级与控制级）的向量指令集，结合忆阻器使能的存内计算与近存计算，高效运行计算内核与数据规模各异的工作负载。MeMCISA 可支持跨不同忆阻器 bank 以及同一 bank 内不同硬件模块的并行指令执行。此外，我们开发了数据依赖处理机制，以支持 MeMCISA 中向量依赖的场景——这类场景在传统基于标量的指令集中并不存在。我们基于 40nm CMOS 工艺实现了 MeMCISA 原型，并配备了指令缓冲与指令调度器等必要外围硬件。为在真实数据库系统中准确研究 MeMCISA 的性能，我们构建了集成可重构 MeMCISA 原型的软硬件协同设计框架，可从原始软件代码出发对数据库工作负载进行端到端仿真。基于该框架，我们使用独立数据库查询以及来自代表性基准（包括 Unibench、神经协同过滤 NCF 与 ResNet-18）的复杂数据库工作负载评估了 MeMCISA 的性能。仿真结果表明，相比通用处理器（CPU/GPU），MeMCISA 的速度提升最高达 41.84× ～ 1767.70×。

## 英文关键词

memory-centric computing; memristor; instruction-set architecture; database workloads; near-memory computing

## 中文关键词

以内存为中心的计算；忆阻器；指令集架构；数据库工作负载；近存计算

[返回 Session 11C](index.md) · [MICRO 2024 主页](../index.md)
