---
title: "Merlin: Multi-tier Optimization of eBPF Code for Performance and Compactness"
description: "ASPLOS 2024 · Session 5A · Merlin：面向性能与紧凑性的 eBPF 代码多层次优化"
tags:
  - "ASPLOS2024"
  - "eBPF Optimization"
  - "LLVM"
---

# Merlin: Multi-tier Optimization of eBPF Code for Performance and Compactness

**中文标题：** Merlin：面向性能与紧凑性的 eBPF 代码多层次优化

**所属 Session：** [Session 5A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jinsong Mao, Hailun Ding, Juan Zhai, Shiqing Ma

**来源：** ASPLOS 2024 第 3 卷，pp. 639–653；[DOI](https://doi.org/10.1145/3620666.3651387)

## 英文摘要

eBPF (extended Berkeley Packet Filter) significantly enhances observability, performance, and security within the Linux kernel, playing a pivotal role in various real-world applications. Implemented as a register-based kernel virtual machine, eBPF features a customized Instruction Set Architecture (ISA) with stringent kernel safety requirements, e.g., a limited number of instructions. This constraint necessitates substantial optimization efforts for eBPF programs to meet performance objectives. Despite the availability of compilers supporting eBPF program compilation, existing tools often overlook key optimization opportunities, resulting in suboptimal performance. In response, this paper introduces Merlin, an optimization framework leveraging customized LLVM passes and bytecode rewriting for Instruction Representation (IR) transformation and bytecode refinement. Merlin employs two primary optimization strategies, i.e., instruction merging and strength reduction. These optimizations are deployed before eBPF verification. We evaluate Merlin across 19 XDP programs (drawn from the Linux kernel, Meta, hXDP, and Cilium) and three eBPF-based systems (Sysdig, Tetragon, and Tracee, each comprising several hundred eBPF programs). The results show that all optimized programs pass the kernel verification. Meanwhile, Merlin can reduce number of instructions by 73% and runtime overhead by 60% compared with the original programs. Merlin can also improve the throughput by 0.59% and reduce the latency by 5.31%, compared to state-of-the-art technique K2 , while being 106 times faster and more scalable to larger and more complex programs without additional manual efforts.

## 中文摘要

eBPF（extended Berkeley Packet Filter，扩展伯克利包过滤器）显著增强了 Linux 内核内的可观测性、性能与安全性，在各种实际应用中发挥着关键作用。eBPF 实现为基于寄存器的内核虚拟机，具有定制的指令集架构（ISA）以及严格的内核安全要求，例如指令数量有限。这一约束使得 eBPF 程序需要大量优化才能达到性能目标。尽管已有支持 eBPF 程序编译的编译器，现有工具往往忽略关键的优化机会，导致性能次优。为此，本文介绍 Merlin，一个利用定制化 LLVM pass 与字节码重写进行指令表示（IR）变换和字节码精化的优化框架。Merlin 采用两种主要优化策略，即指令合并（instruction merging）与强度削减（strength reduction）。这些优化部署在 eBPF 验证之前。我们在 19 个 XDP 程序（取自 Linux 内核、Meta、hXDP 和 Cilium）以及三个基于 eBPF 的系统（Sysdig、Tetragon 和 Tracee，每个都包含数百个 eBPF 程序）上评估 Merlin。结果表明所有优化后的程序都能通过内核验证。同时，相比原始程序，Merlin 可将指令数减少 73%，运行时开销降低 60%。与最先进技术 K2 相比，Merlin 还能将吞吐量提升 0.59%、将延迟降低 5.31%，同时速度快 106 倍，并可无需额外人工投入扩展到更大、更复杂的程序。

## 英文关键词

eBPF Optimization ; LLVM

## 中文关键词

eBPF 优化；LLVM

[返回 Session 5A](index.md) · [ASPLOS 2024 主页](../index.md)