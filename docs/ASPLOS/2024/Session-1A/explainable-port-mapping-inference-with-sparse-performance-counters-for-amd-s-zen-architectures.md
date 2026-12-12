---
title: "Explainable Port Mapping Inference with Sparse Performance Counters for AMD’s Zen Architectures"
description: "ASPLOS 2024 · Session 1A · 面向 AMD Zen 架构的稀疏性能计数器可解释端口映射推断"
tags:
  - "ASPLOS2024"
  - "CPU performance modeling"
  - "port mapping"
  - "performance counters"
---

# Explainable Port Mapping Inference with Sparse Performance Counters for AMD’s Zen Architectures

**中文标题：** 面向 AMD Zen 架构的稀疏性能计数器可解释端口映射推断

**所属 Session：** [Session 1A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Fabian Ritter, Sebastian Hack

**来源：** ASPLOS 2024 第 3 卷，pp. 317–330；[DOI](https://doi.org/10.1145/3620666.3651363)

## 英文摘要

Performance models are instrumental for optimizing performance-sensitive code. When modeling the use of functional units of out-of-order x86-64 CPUs, data availability varies by the manufacturer: Instruction-to-port mappings for Intel’s processors are available, whereas information for AMD’s designs are lacking. The reason for this disparity is that standard techniques to infer exact port mappings require hardware performance counters that AMD does not provide. In this work, we modify the port mapping inference algorithm of the widely used uops.info project to not rely on Intel’s performance counters. The modifications are based on a formal port mapping model with a counter-example-guided algorithm powered by an SMT solver. We investigate in how far AMD’s processors comply with this model and where unexpected performance characteristics prevent an accurate port mapping. Our results provide valuable insights for creators of CPU performance models as well as for software developers who want to achieve peak performance on recent AMD CPUs.

## 中文摘要

性能模型对于优化性能敏感的代码至关重要。在对乱序 x86-64 CPU 的功能单元使用情况进行建模时，数据可得性因厂商而异：Intel 处理器的指令到端口映射是公开的，而 AMD 设计的相关信息则缺失。造成这一差异的原因是，推断精确端口映射的标准技术需要硬件性能计数器，而 AMD 并不提供这些计数器。本文修改了广泛使用的 uops.info 项目中的端口映射推断算法，使其不再依赖 Intel 的性能计数器。这些修改基于一个形式化的端口映射模型，并配备了由 SMT 求解器驱动的反例引导算法。我们研究了 AMD 处理器在多大程度上符合该模型，以及在哪些情况下意外的性能特征会妨碍精确的端口映射。我们的结果为 CPU 性能模型的构建者以及希望在近期 AMD CPU 上达到峰值性能的软件开发人员提供了有价值的洞见。

## 英文关键词

CPU performance modeling ; port mapping ; performance counters ; SMT solver ; out-of-order execution

## 中文关键词

CPU 性能建模；端口映射；性能计数器；SMT 求解器；乱序执行

[返回 Session 1A](index.md) · [ASPLOS 2024 主页](../index.md)