---
title: "ThreadFuser: A SIMT Analysis Framework for MIMD Programs"
description: "MICRO 2024 · Session 7B · ThreadFuser：面向 MIMD 程序的 SIMT 分析框架"
tags:
  - "MICRO2024"
  - "SIMT"
  - "GPU"
  - "Simulation"
---

# ThreadFuser: A SIMT Analysis Framework for MIMD Programs

**中文标题：** ThreadFuser：面向 MIMD 程序的 SIMT 分析框架

**所属 Session：** [Session 7B](index.md) · [MICRO 2024](../index.md)

**作者：** Ahmad Alawneh, Ni Kang, Mahmoud Khairy, Timothy G. Rogers

**来源：** MICRO 2024，pp. 1013–1026；[DOI](https://doi.org/10.1109/MICRO61859.2024.00078)

## 英文摘要

The broad usage of accelerators, such as GPUs, faces two important challenges. Developing code for a new accelerator is expensive and unpredictable. Porting large parallel programs from Multiple Instruction Multiple Data (MIMD) CPUs to Single Instruction Multiple Thread (SIMT) GPUs involves significant effort that may or may not result in improved performance versus the CPU. This high activation energy to create new workloads introduces the second challenge: architects and systems researchers lack a diverse SIMT codebase to study new designs. To tackle these challenges, we introduce ThreadFuser, an analysis framework that efficiently and accurately predicts the performance of any pre-written MIMD program on SIMT hardware. ThreadFuser conducts thorough control and data flow analysis on dynamic CPU program traces, determining the impact of lock-step execution on CPU binaries. ThreadFuser efficiently delivers accurate reports on a MIMD program's divergence and synchronization characteristics. Moreover, ThreadFuser seamlessly integrates with state-of-the-art GPU simulators to conduct detailed analyses and produce fine-grained performance measurements. We evaluate ThreadFuser on a diverse set of 36 CPU workloads, demonstrating the potential and challenges of executing MIMD code on a SIMT machine. We demonstrate ThreadFuser's potential to inform software development decisions and open new areas to explore in data-parallel hardware design.

## 中文摘要

GPU 等加速器的广泛使用面临两项重要挑战。为新加速器开发代码代价高昂且结果难以预测；把大型并行程序从多指令多数据（MIMD）CPU 迁移到单指令多线程（SIMT）GPU 需要大量投入，而结果未必比 CPU 更快。这种创建新工作负载的高“活化能”又引出第二项挑战：体系结构研究者与系统研究者缺乏多样化的 SIMT 代码库来研究新设计。为应对这些挑战，我们提出 ThreadFuser——一个能够高效且准确地预测任意既有 MIMD 程序在 SIMT 硬件上性能的分析框架。ThreadFuser 对 CPU 程序的动态迹执行全面的控制流与数据流分析，判定锁步执行对 CPU 二进制程序的影响。ThreadFuser 能够高效地给出关于 MIMD 程序分歧与同步特性的准确报告。此外，ThreadFuser 可与最先进的 GPU 模拟器无缝集成，以开展细致分析并产出细粒度性能测量。我们在 36 个多样化 CPU 工作负载上评估 ThreadFuser，展示了在 SIMT 机器上执行 MIMD 代码的潜力与挑战。我们展示了 ThreadFuser 在辅助软件开发决策、以及开拓数据并行硬件设计新探索方向方面的潜力。

## 英文关键词

SIMT; GPU; Programmability; Simulation; Performance

## 中文关键词

SIMT；GPU；可编程性；仿真；性能

[返回 Session 7B](index.md) · [MICRO 2024 主页](../index.md)
