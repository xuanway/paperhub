---
title: "TrackFM: Far-out Compiler Support for a Far Memory World"
description: "ASPLOS 2024 · Session 2C · TrackFM：面向远内存世界的远程编译器支持"
tags:
  - "ASPLOS2024"
  - "disaggregated memory"
  - "compilers"
  - "far memory"
---

# TrackFM: Far-out Compiler Support for a Far Memory World

**中文标题：** TrackFM：面向远内存世界的远程编译器支持

**所属 Session：** [Session 2C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Brian R. Tauro, Brian Suchy, Simone Campanoni, Peter Dinda, Kyle C. Hale

**来源：** ASPLOS 2024 第 1 卷，pp. 401–419；[DOI](https://doi.org/10.1145/3617232.3624856)

## 英文摘要

Large memory workloads with favorable locality of reference can benefit by extending the memory hierarchy across machines. Systems that enable such far memory configurations can improve application performance and overall memory utilization in a cluster. There are two current alternatives for software-based far memory: kernel-based and library-based. Kernel-based approaches sacrifice performance to achieve programmer transparency, while library-based approaches sacrifice programmer transparency to achieve performance. We argue for a novel third approach, the compiler-based approach, which sacrifices neither performance nor programmer transparency. Modern compiler analysis and transformation techniques, combined with a suitable tightly-coupled runtime system, enable this approach. We describe the design, implementation, and evaluation of TrackFM, a new compiler-based far memory system. Through extensive benchmarking, we demonstrate that TrackFM outperforms kernel-based approaches by up to 2× while retaining their programmer transparency, and that TrackFM can perform similarly to a state-of-the-art library-based system (within 10%). The application is merely recompiled to reap these benefits.

## 中文摘要

具有良好引用局部性的大内存负载，可以通过跨机器扩展内存层次而受益。支持此类远内存配置的系统可以提升应用性能以及集群整体的内存利用率。目前基于软件的远内存有两种方案：基于内核的方案与基于库的方案。基于内核的方案牺牲性能换取程序员透明性，而基于库的方案牺牲程序员透明性换取性能。我们主张第三种新方案——基于编译器的方案，它既不牺牲性能也不牺牲程序员透明性。现代编译器的分析与变换技术，结合合适的紧耦合运行时系统，使这一方案成为可能。我们描述了 TrackFM 的设计、实现与评估，这是一个新的基于编译器的远内存系统。通过大量基准测试，我们证明 TrackFM 相比基于内核的方案最高快 2×，同时保持其程序员透明性，并且 TrackFM 能够与最先进的基于库的系统表现相当（差距在 10% 以内）。应用只需重新编译即可获得这些收益。

## 英文关键词

disaggregated memory ; compilers ; far memory

## 中文关键词

分离式内存；编译器；远端内存

[返回 Session 2C](index.md) · [ASPLOS 2024 主页](../index.md)