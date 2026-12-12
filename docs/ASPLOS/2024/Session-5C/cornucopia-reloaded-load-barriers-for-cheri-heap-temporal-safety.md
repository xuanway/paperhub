---
title: "Cornucopia Reloaded: Load Barriers for CHERI Heap Temporal Safety"
description: "ASPLOS 2024 · Session 5C · Cornucopia Reloaded：面向 CHERI 堆内存时序安全的加载屏障"
tags:
  - "ASPLOS2024"
  - "capability revocation"
  - "CHERI"
  - "temporal safety"
---

# Cornucopia Reloaded: Load Barriers for CHERI Heap Temporal Safety

**中文标题：** Cornucopia Reloaded：面向 CHERI 堆内存时序安全的加载屏障

**所属 Session：** [Session 5C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Nathaniel Wesley Filardo, Brett F. Gutstein, Jonathan Woodruff, Jessica Clarke, Peter Rugg, Brooks Davis, Mark Johnston, Robert Norton, David Chisnall, Simon W. Moore, Peter G. Neumann, Robert N. M. Watson

**来源：** ASPLOS 2024 第 2 卷，pp. 251–268；[DOI](https://doi.org/10.1145/3620665.3640416)

## 英文摘要

Violations of temporal memory safety (“use after free”, “UAF”) continue to pose a significant threat to software security. The CHERI capability architecture has shown promise as a technology for C and C++ language reference integrity and spatial memory safety. Building atop CHERI, prior works – CHERIvoke and Cornucopia – have explored adding heap temporal safety. The most pressing limitation of Cornucopia was its impractical “stop-the-world” pause times. We present Cornucopia Reloaded, a re-designed drop-in replacement implementation of CHERI temporal safety, using a novel architectural feature – a per-page capability load barrier, added in Arm’s Morello prototype CPU and CHERI-RISC-V – to nearly eliminate application pauses. We analyze the performance of Reloaded as well as Cornucopia and CHERIvoke on Morello, using the CHERI-compatible SPEC CPU2006 INT workloads to assess its impact on batch workloads and using pgbench and gRPC QPS as surrogate interactive workloads. Under Reloaded, applications no longer experience significant revocation-induced stop-the-world periods, without additional wall-or CPU-time cost over Cornucopia and with median 87% of Cornucopia’s DRAM traffic overheads across SPEC CPU2006 and < 50% for pgbench.

## 中文摘要

对时序内存安全的违反（“释放后使用”，“UAF”）持续对软件安全构成重大威胁。CHERI 能力架构已被证明是为 C 和 C++ 语言提供引用完整性与空间内存安全的有前景的技术。在此前的工作中，CHERIvoke 与 Cornucopia 已在 CHERI 之上探索了增加堆内存时序安全。Cornucopia 最突出的局限是其不切实际的“停止世界”（stop-the-world）停顿时间。我们提出 Cornucopia Reloaded，这是 CHERI 时序安全的一个经过重新设计的直接替代实现，它采用了一项新颖的架构特性——在 Arm 的 Morello 原型 CPU 与 CHERI-RISC-V 中加入的按页能力加载屏障——从而几乎消除了应用停顿。我们在 Morello 上分析了 Reloaded 以及 Cornucopia 与 CHERIvoke 的性能，使用兼容 CHERI 的 SPEC CPU2006 INT 负载评估其对批处理负载的影响，并使用 pgbench 与 gRPC QPS 作为代表性的交互式负载。在 Reloaded 下，应用不再经历明显的由能力撤销引起的停止世界时段，且相对 Cornucopia 没有额外的墙钟时间或 CPU 时间开销，在 SPEC CPU2006 上其中位 DRAM 流量开销为 Cornucopia 的 87%，在 pgbench 上则低于 50%。

## 英文关键词

capability revocation ; CHERI ; temporal safety ; use after free

## 中文关键词

能力撤销；CHERI；时序安全；释放后使用

[返回 Session 5C](index.md) · [ASPLOS 2024 主页](../index.md)