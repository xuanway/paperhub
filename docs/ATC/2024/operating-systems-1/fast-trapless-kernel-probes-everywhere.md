---
title: "Fast (Trapless) Kernel Probes Everywhere"
description: "ATC 2024 · Operating Systems 1 · 快速（无陷入）内核探针随处可用"
tags:
  - "ATC2024"
  - "kernel probes (kprobes)"
  - "trapless probing"
  - "operating system kernel"
---

# Fast (Trapless) Kernel Probes Everywhere

**中文标题：** 快速（无陷入）内核探针随处可用

**所属 Session：** [Operating Systems 1](index.md) · [ATC 2024](../index.md)

**作者：** Jinghao Jia, Michael V. Le, Salman Ahmed, Dan Williams, Hani Jamjoom, Tianyin Xu

**来源：** ATC 2024，pp. 379–386；[官方页面](https://www.usenix.org/conference/atc24/presentation/jia)

## 英文摘要

The ability to efficiently probe and instrument a running operating system (OS) kernel is critical for debugging, system security, and performance monitoring. While efforts to optimize the widely used kprobes in Linux over the past two decades have greatly improved its performance, many fundamental gaps remain that prevent it from being completely efficient. Specifically, we find that kprobe is only optimized for ~80% of kernel instructions, leaving the remaining probeable kernel code to suffer the severe penalties of double traps needed by the kprobe implementation. In this paper, we focus on the design and implementation of an efficient and general trapless kernel probing mechanism (no hardware exceptions) that can be applied to almost all code in Linux. We discover that the main limitation of current probe optimization efforts comes from not being able to assume or change certain properties/layouts of the target kernel code. Our main insight is that by introducing strategically placed nops, thus slightly changing the code layout, we can overcome this main limitation. We implement our mechanism on Linux kprobe, which is transparent to the users. Our evaluation shows a 10x improvement of probe performance over standard kprobe while providing this level of performance for 96% of kernel code.

## 中文摘要

高效地探测与插桩正在运行的操作系统（OS）内核，对调试、系统安全与性能监控至关重要。过去二十年中，优化 Linux 中广泛使用的 kprobes 的努力已大幅提升了其性能，但仍存在许多根本性缺口，使其无法做到完全高效。具体而言，我们发现 kprobe 仅对约 80% 的内核指令做了优化，剩余可探测的内核代码仍需承受 kprobe 实现所需的双重陷入（double trap）的严重代价。本文聚焦于一种高效且通用的无陷入（trapless，即不使用硬件异常）内核探测机制的设计与实现，该机制几乎可应用于 Linux 中的所有代码。我们发现，当前探测优化工作的主要限制在于无法假定或改变目标内核代码的某些属性/布局。我们的核心洞察是：通过策略性地插入 nop 指令，从而略微改变代码布局，即可克服这一主要限制。我们在 Linux kprobe 上实现了该机制，且对用户完全透明。评估表明，与标准 kprobe 相比，我们的探测性能提升 10 倍，同时可为 96% 的内核代码提供这一级别的性能。

## 英文关键词

kernel probes (kprobes) ; trapless probing ; operating system kernel ; instrumentation ; double traps

## 中文关键词

内核探针（kprobes）；无陷入探测；操作系统内核；插桩；双重陷入

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
