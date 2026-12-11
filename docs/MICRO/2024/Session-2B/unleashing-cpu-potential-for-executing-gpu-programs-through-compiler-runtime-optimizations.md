---
title: "Unleashing CPU Potential for Executing GPU Programs through Compiler/Runtime Optimizations"
description: "MICRO 2024 · Session 2B · 通过编译器与运行时优化释放 CPU 执行 GPU 程序的潜力"
tags:
  - "MICRO2024"
  - "Compiler Optimization"
  - "GPU Program"
  - "CPU-GPU Heterogeneous"
---

# Unleashing CPU Potential for Executing GPU Programs through Compiler/Runtime Optimizations

**中文标题：** 通过编译器与运行时优化释放 CPU 执行 GPU 程序的潜力

**所属 Session：** [Session 2B](index.md) · [MICRO 2024](../index.md)

**作者：** Ruobing Han, Jisheng Zhao, Hyesoon Kim

**来源：** MICRO 2024，pp. 186–200；[DOI](https://doi.org/10.1109/MICRO61859.2024.00023)

## 英文摘要

Although modern CPUs deliver high performance, they are often under-utilized in CPU-GPU heterogeneous systems. Enabling CPUs to execute GPU programs facilitates workload sharing between CPUs and GPUs, which can increase CPU device utilization and overall benefit heterogeneous systems. The flat collapsing transformation represents a state-of-the-art solution for GPU-to-CPU migration and is widely accepted in both academic and commercial projects. However, in this paper, we identify that CPU programs transformed by flat collapsing transformation are not compatible with standard CPU compiler optimizations and runtime environments, which leads to suboptimal performance. Based on the observation, we propose four compiler/runtime optimizations. These optimizations complement flat collapsing transformation and help generate high-performance programs. Our evaluations demonstrate an average performance improvement of 20.84% over the state-of-the-art framework on an x86 CPU and 16.10% on an ARM CPU.

## 中文摘要

尽管现代 CPU 具备很高的性能，但在 CPU-GPU 异构系统中它们常常未被充分利用。让 CPU 能够执行 GPU 程序可促进 CPU 与 GPU 之间的工作负载共享，从而提高 CPU 设备的利用率并使异构系统整体受益。扁平塌缩变换（flat collapsing transformation）是 GPU 到 CPU 迁移的一种先进方案，已被学术界与商业项目广泛接受。然而，本文发现经扁平塌缩变换生成的 CPU 程序与标准 CPU 编译器优化及运行环境并不兼容，导致性能次优。基于这一观察，我们提出四项编译器/运行时优化。这些优化与扁平塌缩变换形成互补，有助于生成高性能程序。评估表明，在 x86 CPU 上相比最先进框架平均性能提升 20.84%，在 ARM CPU 上提升 16.10%。

## 英文关键词

CPU-GPU heterogeneous systems; flat collapsing transformation; compiler optimization; runtime optimization; GPU program migration

## 中文关键词

CPU-GPU 异构系统；扁平塌缩变换；编译器优化；运行时优化；GPU 程序迁移

## 代码与研究制品

- 研究制品仓库：[https://github.com/drcut/CuPBoP-MICRO-AE/tree/v1.0.0](https://github.com/drcut/CuPBoP-MICRO-AE/tree/v1.0.0)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13250263](https://doi.org/10.5281/zenodo.13250263)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 2B](index.md) · [MICRO 2024 主页](../index.md)
