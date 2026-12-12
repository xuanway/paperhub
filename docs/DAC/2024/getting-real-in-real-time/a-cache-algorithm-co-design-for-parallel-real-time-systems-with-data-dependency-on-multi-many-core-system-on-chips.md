---
title: "A Cache/Algorithm Co-design for Parallel Real-Time Systems with Data Dependency on Multi/Many-core System-on-Chips"
description: "DAC 2024 · Getting Real in Real-Time · 面向多核/众核片上系统中具有数据依赖的并行实时系统的缓存/算法协同设计"
tags:
  - "DAC2024"
  - "L1.5 cache"
  - "Cache management"
  - "Parallel real-time systems"
---

# A Cache/Algorithm Co-design for Parallel Real-Time Systems with Data Dependency on Multi/Many-core System-on-Chips

**中文标题：** 面向多核/众核片上系统中具有数据依赖的并行实时系统的缓存/算法协同设计

**所属 Session：** [Getting Real in Real-Time](index.md) · [DAC 2024](../index.md)

**作者：** Zhe Jiang, Shuai Zhao, Ran Wei, Yiyang Gao, Jing Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a143；[DOI](https://doi.org/10.1145/3649329.3657372)

## 英文摘要

Parallel real-time systems rely on a shared cache for dependent data transmission. A conventional shared cache suffers from intensive interference, yet existing cache management techniques only ensure determinism for single-threaded tasks. This paper introduces a virtual indexed, physically tagged, selectively-inclusive, non-exclusive L1.5 Cache, offering way-level control and fine-grained sharing capabilities. Focusing on DAG tasks, we construct a scheduling method that exploits the L1.5 Cache to reduce data transmission, hence, the makespan. As a systematical solution, we built a real system, from the SoC and the ISA to the programming model. Experiments show that our solution significantly improves the timing performance of DAG tasks with negligible overheads.

## 中文摘要

并行实时系统依赖共享缓存进行依赖数据的传输。传统的共享缓存会受到严重干扰，而现有的缓存管理技术仅能为单线程任务保证确定性。本文介绍一种虚拟索引、物理标记、选择性包含、非独占的 L1.5 缓存，提供路级控制与细粒度共享能力。针对 DAG 任务，我们构建了一种调度方法，利用 L1.5 缓存减少数据传输，从而缩短完工时间（makespan）。作为一个系统性解决方案，我们构建了从 SoC、ISA 到编程模型的真实系统。实验表明，我们的方案以可忽略的开销显著提升了 DAG 任务的时序性能。

## 英文关键词

L1.5 cache ; Cache management ; Parallel real-time systems ; DAG tasks ; System-on-Chips

## 中文关键词

L1.5 缓存；缓存管理；并行实时系统；DAG 任务；片上系统（SoC）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
