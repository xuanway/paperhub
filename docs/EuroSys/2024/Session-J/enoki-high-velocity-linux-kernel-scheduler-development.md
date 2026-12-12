---
title: "Enoki: High Velocity Linux Kernel Scheduler Development"
description: "EuroSys 2024 · Session J · Enoki：高速的 Linux 内核调度器开发"
tags:
  - "EuroSys2024"
  - "scheduling"
  - "kernel development"
  - "velocity"
---

# Enoki: High Velocity Linux Kernel Scheduler Development

**中文标题：** Enoki：高速的 Linux 内核调度器开发

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Samantha Miller, Anirudh Kumar, Tanay Vakharia（University of Washington）；Ang Chen（University of Michigan）；Danyang Zhuo（Duke University）；Thomas Anderson（University of Washington）

**来源：** EuroSys 2024，pp. 962–980；[DOI](https://doi.org/10.1145/3627703.3629569)

## 英文摘要

Kernel task scheduling is important for application performance, adaptability to new hardware, and complex user requirements. However, developing, testing, and debugging new scheduling algorithms in Linux, the most widely used cloud operating system, is slow and difficult. We developed Enoki, a framework for high velocity development of Linux kernel schedulers. Enoki schedulers are written in safe Rust, and the system supports live upgrade of new scheduling policies into the kernel, userspace debugging, and bidirectional communication with applications. A scheduler implemented with Enoki achieved near identical performance (within 1% on average) to the default Linux scheduler CFS on a wide range of benchmarks. Enoki is also able to support a range of research schedulers, specifically the Shinjuku scheduler, a locality aware scheduler, and the Arachne core arbiter, with good performance.

## 中文摘要

内核任务调度对于应用性能、对新硬件的适应性以及满足复杂的用户需求都十分重要。然而，在最广泛使用的云操作系统 Linux 中开发、测试和调试新的调度算法既缓慢又困难。我们开发了 Enoki，一个用于高速开发 Linux 内核调度器的框架。Enoki 调度器使用安全的 Rust 编写，该系统支持将新的调度策略热升级到内核中、支持用户态调试，并支持与应用程序进行双向通信。用 Enoki 实现的调度器在广泛的基准测试上取得了与默认 Linux 调度器 CFS 近乎相同的性能（平均在 1% 以内）。Enoki 还能支持一系列研究性调度器，特别是 Shinjuku 调度器、一个局部性感知调度器以及 Arachne 核心仲裁器，并且性能良好。

## 英文关键词

scheduling; kernel development; velocity

## 中文关键词

调度；内核开发；开发速度

## 代码与研究制品

- 代码仓库：[https://github.com/smiller123/enoki](https://github.com/smiller123/enoki)

以上入口来自论文正文或 Artifact 附录。

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
