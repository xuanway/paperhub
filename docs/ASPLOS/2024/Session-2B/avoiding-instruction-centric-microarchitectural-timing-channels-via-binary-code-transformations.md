---
title: "Avoiding Instruction-Centric Microarchitectural Timing Channels Via Binary-Code Transformations"
description: "ASPLOS 2024 · Session 2B · 通过二进制代码变换规避以指令为中心的微架构时序信道"
tags:
  - "ASPLOS2024"
  - "microarchitectural side channels"
  - "silent stores"
  - "computation simplification"
---

# Avoiding Instruction-Centric Microarchitectural Timing Channels Via Binary-Code Transformations

**中文标题：** 通过二进制代码变换规避以指令为中心的微架构时序信道

**所属 Session：** [Session 2B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Michael Flanders, Reshabh K Sharma, Alexandra E. Michael, Dan Grossman, David Kohlbrenner

**来源：** ASPLOS 2024 第 2 卷，pp. 120–136；[DOI](https://doi.org/10.1145/3620665.3640400)

## 英文摘要

With the end of Moore’s Law-based scaling, novel microarchitectural optimizations are being patented, researched, and implemented at an increasing rate. Previous research has examined recently published patents and papers and demonstrated ways these upcoming optimizations present new security risks via novel side channels. As these side channels are introduced by microarchitectural optimization, they are not generically solvable in source code. In this paper, we build program analysis and transformation tools for automatically mitigating the security risks introduced by future instruction-centric microarchitectural optimizations. We focus on two classes of optimizations that are not yet deployed: silent stores and computation simplification. Silent stores are known to leak secret data being written to memory by dropping in-flight stores that will have no effect. Computation simplification is known to leak operands to arithmetic instructions by shortcutting trivial computations at execution time. This presents problems that classical constant-time techniques cannot handle: register spills, address calculations, and the micro-ops of complex instructions are all potentially leaky. To address these problems, we design, implement, and evaluate a process and tool, cio, for detecting and mitigating these types of side channels in cryptographic code. cio is a backstop, providing verified mitigation for novel microarchitectural side-channels when more specialized and efficient hardware or software tools, such as microcode patches, are not yet available.

## 中文摘要

随着基于摩尔定律的缩放走向终结，新颖的微架构优化正以越来越快的速度被申请专利、研究和实现。先前的研究考察了近期公布的专利与论文，并展示了这些即将到来的优化如何通过新型侧信道带来新的安全风险。由于这些侧信道是由微架构优化引入的，它们无法在源码层面被通用地解决。在本文中，我们构建了程序分析与变换工具，用于自动缓解未来以指令为中心的微架构优化所引入的安全风险。我们聚焦于两类尚未部署的优化：静默存储（silent stores）与计算简化（computation simplification）。已知静默存储会通过丢弃不会产生效果的在途存储，泄露正在写入内存的秘密数据。已知计算简化会在执行时走捷径处理平凡计算，从而泄露算术指令的操作数。这带来了经典常数时间技术无法处理的问题：寄存器溢出、地址计算以及复杂指令的微操作都可能泄露信息。为应对这些问题，我们设计、实现并评估了一个过程与工具 cio，用于在密码学代码中检测并缓解这类侧信道。cio 是一个兜底手段：在更专门、更高效的硬件或软件工具（例如微码补丁）尚不可用时，为新型微架构侧信道提供经过验证的缓解。

## 英文关键词

microarchitectural side channels ; silent stores ; computation simplification ; binary code transformation ; constant-time techniques

## 中文关键词

微架构侧信道；静默存储；计算简化；二进制代码变换；常数时间技术

[返回 Session 2B](index.md) · [ASPLOS 2024 主页](../index.md)