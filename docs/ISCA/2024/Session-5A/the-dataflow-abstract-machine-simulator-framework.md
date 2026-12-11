---
title: "The Dataflow Abstract Machine Simulator Framework"
description: "ISCA 2024 · Session 5A · 数据流抽象机（DAM）：一种数据流系统仿真器框架"
tags:
  - "ISCA2024"
  - "Parallel Discrete Event Simulation"
  - "Dataflow Accelerators"
  - "Modeling"
---

# The Dataflow Abstract Machine Simulator Framework

**中文标题：** 数据流抽象机（DAM）：一种数据流系统仿真器框架

**所属 Session：** [Session 5A](index.md) · [ISCA 2024](../index.md)

**作者：** Nathan Zhang, Rubens Lacouture, Gina Sohn, Paul Mure, Qizheng Zhang, Fredrik Kjolstad, Kunle Olukotun

**来源：** ISCA 2024，pp. 532–547；[DOI](https://doi.org/10.1109/ISCA59077.2024.00046)

## 英文摘要

Machine Simulator Framework Nathan Zhang Stanford University Stanford, USA stanfurd@stanford.edu Rubens Lacouture Stanford University Stanford, USA rubensl@stanford.edu Gina Sohn Stanford University Stanford, USA ginasohn@stanford.edu Paul Mure MIT Cambridge, USA paulmure@mit.edu Qizheng Zhang Stanford University Stanford, USA qizhengz@stanford.edu Fredrik Kjolstad Stanford University Stanford, USA kjolstad@stanford.edu Kunle Olukotun Stanford University Stanford, USA kunle@stanford.edu Abstract—The growing interest in novel dataflow architectures and streaming execution paradigms has created the need for a simulator optimized for modeling dataflow systems. To fill this need, we present three new techniques that make it feasible to simulate complex systems consisting of thousands of components. First, we introduce an interface based on Communicating Sequential Processes which allows users to simultaneously describe functional and timing characteristics. Second, we introduce a scalable point-to-point synchronization scheme that avoids global synchronization. Finally, we demonstrate a technique to exploit slack in the simulated system, such as FIFOs, to increase simulation parallelism. We implement these techniques in the Dataflow Abstract Machine (DAM), a parallel simulator framework for dataflow systems. We demonstrate the benefits of using DAM by highlighting three case studies using the framework. First, we use DAM directly as an exploration tool for streaming algorithms on dataflow hardware. We simulate two different implementations of the attention algorithm used in large language models, and use DAM to show that the second implementation only requires a constant amount of local memory. Second, we re-implement a simulator for a sparse tensor algebra accelerator, resulting in 57% less code and a simulation speed-up of up to four orders of magnitude. Finally, we demonstrate a general technique for timemultiplexing real hardware to simulate multiple virtual copies of the hardware using DAM.

## 中文摘要

对新颖数据流架构与流式执行范式的兴趣日益增长，产生了对一种专为数据流系统建模而优化的仿真器的需求。为满足这一需求，我们提出三项新技术，使得仿真由数千个组件构成的复杂系统成为可行。首先，我们引入一种基于通信顺序进程（Communicating Sequential Processes）的接口，允许用户同时描述功能特性与时序特性。其次，我们引入一种可扩展的点对点同步方案，避免了全局同步。最后，我们展示了一种利用被仿真系统中的松弛（slack，例如 FIFO）来提升仿真并行度的技术。我们将这些技术实现于数据流抽象机（Dataflow Abstract Machine, DAM）——一个面向数据流系统的并行仿真器框架——之中。我们通过三个使用该框架的案例研究来展示使用 DAM 的收益。首先，我们直接将 DAM 用作数据流硬件上流式算法的探索工具。我们仿真了大语言模型（large language model）中所用 attention 算法的两种不同实现，并用 DAM 表明第二种实现只需常数规模的本地内存。其次，我们重新实现了一个稀疏张量代数加速器的仿真器，代码量减少 57%，仿真加速最高达四个数量级。最后，我们展示了一种通用技术：使用 DAM 对真实硬件进行时分复用（time-multiplexing），以仿真该硬件的多个虚拟副本。

## 英文关键词

Parallel Discrete Event Simulation; Dataflow Accelerators; Modeling

## 中文关键词

并行离散事件仿真；数据流加速器；建模

[返回 Session 5A](index.md) · [ISCA 2024 主页](../index.md)
