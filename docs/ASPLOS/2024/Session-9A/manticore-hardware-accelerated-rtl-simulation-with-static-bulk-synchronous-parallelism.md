---
title: "Manticore: Hardware-Accelerated RTL Simulation with Static Bulk-Synchronous Parallelism"
description: "ASPLOS 2024 · Session 9A · Manticore：基于静态批量同步并行的硬件加速 RTL 仿真"
tags:
  - "ASPLOS2024"
  - "RTL simulation"
  - "bulk-synchronous parallelism"
  - "static scheduling"
---

# Manticore: Hardware-Accelerated RTL Simulation with Static Bulk-Synchronous Parallelism

**中文标题：** Manticore：基于静态批量同步并行的硬件加速 RTL 仿真

**所属 Session：** [Session 9A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Mahyar Emami, Sahand Kashani, Keisuke Kamahori, Mohammad Sepehr Pourghannad, Ritik Raj, James R. Larus

**来源：** ASPLOS 2024 第 4 卷，pp. 219–237；[DOI](https://doi.org/10.1145/3623278.3624750)

## 英文摘要

The demise of Moore’s Law and Dennard Scaling has revived interest in specialized computer architectures and accelerators. Verification and testing of this hardware depend heavily upon cycle-accurate simulation of register-transfer-level (RTL) designs. The fastest software RTL simulators can simulate designs at 1–1000 kHz, i.e., more than three orders of magnitude slower than hardware. Improved simulators can increase designers’ productivity by speeding design iterations and permitting more exhaustive exploration. One possibility is to exploit low-level parallelism, as RTL expresses considerable fine-grain concurrency. Unfortunately, state-of-the-art RTL simulators often perform best on a single core since modern processors cannot effectively exploit fine-grain parallelism. This work presents Manticore: a parallel computer designed to accelerate RTL simulation. Manticore uses a static bulk-synchronous parallel (BSP) execution model to eliminate fine-grain synchronization overhead. It relies entirely on a compiler to schedule resources and communication, which is feasible since RTL code contains few divergent execution paths. With static scheduling, communication and synchronization no longer incur runtime overhead, making fine-grain parallelism practical. Moreover, static scheduling dramatically simplifies processor implementation, significantly increasing the number of cores that fit on a chip. Our 225-core FPGA implementation running at 475 MHz outperforms a state-of-the-art RTL simulator running on desktop and server computers in 8 out of 9 benchmarks.

## 中文摘要

摩尔定律与登纳德缩放的终结重新激起了人们对专用计算机体系结构和加速器的兴趣。此类硬件的验证与测试在很大程度上依赖于对寄存器传输级（RTL）设计的周期精确仿真。最快的软件 RTL 仿真器能以 1–1000 kHz 的速度仿真设计，即比硬件慢三个数量级以上。改进的仿真器可以通过加快设计迭代并允许更彻底的探索来提高设计者生产力。一种可能是利用底层并行性，因为 RTL 表达了相当多的细粒度并发。不幸的是，最先进的 RTL 仿真器往往在单核上表现最佳，因为现代处理器无法有效利用细粒度并行性。本工作提出 Manticore：一台旨在加速 RTL 仿真的并行计算机。Manticore 使用静态批量同步并行（BSP）执行模型来消除细粒度同步开销。它完全依靠编译器来调度资源和通信，这是可行的，因为 RTL 代码中几乎没有发散的执行路径。借助静态调度，通信和同步不再产生运行时开销，使细粒度并行变得实用。此外，静态调度极大地简化了处理器实现，显著增加了单芯片上可容纳的核心数量。我们的 225 核 FPGA 实现在 475 MHz 下运行，在 9 个基准中的 8 个上优于在台式机和服务器计算机上运行的最先进 RTL 仿真器。

## 英文关键词

RTL simulation ; bulk-synchronous parallelism ; static scheduling ; FPGA ; cycle-accurate simulation

## 中文关键词

RTL 仿真；批量同步并行；静态调度；FPGA；周期精确仿真

[返回 Session 9A](index.md) · [ASPLOS 2024 主页](../index.md)