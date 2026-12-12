---
title: "Compiling Loop-Based Nested Parallelism for Irregular Workloads"
description: "ASPLOS 2024 · Session 8C · 为不规则负载编译基于循环的嵌套并行"
tags:
  - "ASPLOS2024"
  - "nested parallelism"
  - "granularity control"
  - "heartbeat scheduling"
---

# Compiling Loop-Based Nested Parallelism for Irregular Workloads

**中文标题：** 为不规则负载编译基于循环的嵌套并行

**所属 Session：** [Session 8C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yian Su, Mike Rainey, Nick Wanninger, Nadharm Dhiantravan, Jasper Liang, Umut A. Acar, Peter Dinda, Simone Campanoni

**来源：** ASPLOS 2024 第 2 卷，pp. 232–250；[DOI](https://doi.org/10.1145/3620665.3640405)

## 英文摘要

Modern programming languages offer special syntax and semantics for logical fork-join parallelism in the form of parallel loops, allowing them to be nested, e.g., a parallel loop within another parallel loop. This expressiveness comes at a price, however: on modern multicore systems, realizing logical parallelism results in overheads due to the creation and management of parallel tasks, which can wipe out the benefits of parallelism. Today, we expect application programmers to cope with it by manually tuning and optimizing their code. Such tuning requires programmers to reason about architectural factors hidden behind layers of software abstractions, such as task scheduling and load balancing. Managing these factors is particularly challenging when workloads are irregular because their performance is input-sensitive. This paper presents HBC, the first compiler that translates C/C++ programs with high-level, fork-join constructs (e.g., OpenMP) to binaries capable of automatically controlling the cost of parallelism and dealing with irregular, input-sensitive workloads. The basis of our approach is Heartbeat Scheduling, a recent proposal for automatic granularity control, which is backed by formal guarantees on performance. HBC binaries outperform OpenMP binaries for workloads for which even entirely manual solutions struggle to find the right balance between parallelism and its costs.

## 中文摘要

现代编程语言以并行循环的形式为逻辑 fork-join 并行提供了特殊的语法和语义，允许它们被嵌套，例如一个并行循环位于另一个并行循环之内。然而，这种表达力是有代价的：在现代多核系统上，实现逻辑并行会因并行任务的创建和管理而产生开销，这可能抵消并行带来的收益。如今，我们期望应用程序员通过手动调优和优化代码来应对这一问题。这种调优要求程序员对隐藏在层层软件抽象之后的架构因素（如任务调度和负载均衡）进行推理。当工作负载不规则时，管理这些因素尤为困难，因为其性能对输入敏感。本文提出 HBC，这是首个将带有高层 fork-join 结构（例如 OpenMP）的 C/C++ 程序转换为能够自动控制并行开销并处理不规则的、输入敏感工作负载的二进制文件的编译器。我们方法的基础是心跳调度（Heartbeat Scheduling），这是最近提出的一种自动粒度控制方案，并有关于性能的形式化保证作为支撑。对于即使是完全手动方案也难以在并行性与并行代价之间找到正确平衡的工作负载，HBC 生成的二进制文件优于 OpenMP 二进制文件。

## 英文关键词

nested parallelism ; granularity control ; heartbeat scheduling ; irregular workloads ; fork-join

## 中文关键词

嵌套并行；粒度控制；心跳调度；不规则负载；fork-join

[返回 Session 8C](index.md) · [ASPLOS 2024 主页](../index.md)