---
title: "Prosper: Program Stack Persistence in Hybrid Memory Systems"
description: "HPCA 2024 · Cache & Memory System"
tags:
  - "HPCA2024"
  - "Cache & Memory System"
---

# Prosper: Program Stack Persistence in Hybrid Memory Systems

**作者：** Arun KP, Debadatta Mishra（Indian Institute of Technology Kanpur）；Biswabandan Panda（Indian Institute of Technology Bombay）

**会议：** HPCA 2024，pp. 1168–1183；[DOI](https://doi.org/10.1109/HPCA57654.2024.00091)

---

## 中文标题

Prosper：混合内存系统中的程序栈持久化

## 英文摘要

A persistent and crash-consistent execution state is essential for systems to guarantee resilience against power failures and abrupt system crashes. The availability of non-volatile memory (NVM) with read/write latency comparable to DRAM allows designing efficient checkpoint mechanisms for process persistence. Operating system (OS) level checkpoint solutions require capturing the change in the execution state of a process in an efficient manner. One of the crucial components of the execution state of any process is its memory state consisting of mutable stack and heap segments. Tracking modifications to the program stack is interesting because of its unique grow/shrink usage pattern and activation record write characteristics. Moreover, the stack is used in a programmer-agnostic manner where the compiler makes use of the support provided by the underlying ISA to use the stack and the OS manages the memory used by the stack region in an on-demand fashion.

In this paper, we show the benefit of a checkpoint-based mechanism for stack persistence and the inefficiency of adapting existing generic memory persistence mechanisms for the stack region. We propose Prosper, a hardware-software (OS) co-designed checkpoint approach for stack persistence. Prosper tracks stack changes at sub-page byte granularity in hardware, allowing symbiosis with OS to realize efficient checkpoints of the stack region. Prosper significantly reduces (on average ~4×) the amount of data copied during checkpoint and improves the overall checkpoint time with minimum overhead (less than 1% on average). Integration of Prosper with existing state-of-the-art memory persistence mechanisms (such as SSP) for heap provides 2.6× improvement over solely using the state-of-the-art mechanism for the entire memory area persistence.

## 中文摘要

持久且崩溃一致的执行状态，是系统在掉电与突发的系统崩溃面前保证韧性的基础。非易失内存（NVM）的读写时延可与 DRAM 相比，这使为进程持久化设计高效的检查点机制成为可能。操作系统（OS）层的检查点方案要求以高效方式捕获进程执行状态的变化。任何进程执行状态中的关键组成部分之一，是由可变栈段与堆段构成的内存状态。跟踪程序栈的修改之所以值得关注，是因为其独特的增长/收缩使用模式以及活动记录的写入特征。此外，栈的使用方式与程序员无关：编译器利用底层 ISA 提供的支持来使用栈，而 OS 以按需方式管理栈区域所占用的内存。

本文展示了基于检查点的机制用于栈持久化的收益，以及把现有通用内存持久化机制套用于栈区域的低效之处。我们提出 Prosper——一种面向栈持久化的软硬件（OS）协同设计检查点方案。Prosper 在硬件中按亚页字节粒度跟踪栈变化，从而与 OS 共生，实现对栈区域的高效检查点。Prosper 显著减少了检查点期间所复制的数据量（平均约 4×），并在平均不足 1% 的极小开销下缩短了整体检查点时间。将 Prosper 与现有最先进的堆内存持久化机制（如 SSP）集成，相比对整片内存区域仅使用最先进机制，可获得 2.6× 的提升。

## 英文关键词

program stack persistence; checkpointing; non-volatile memory; hybrid memory systems; crash consistency

## 中文关键词

程序栈持久化；检查点；非易失内存；混合内存系统；崩溃一致性

[返回 Session 10C](index.md) · [HPCA 2024 主页](../index.md)
