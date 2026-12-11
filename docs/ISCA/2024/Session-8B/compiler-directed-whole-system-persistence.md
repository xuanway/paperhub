---
title: "Compiler-Directed Whole-System Persistence"
description: "ISCA 2024 · Session 8B · 编译器指导的全系统持久化"
tags:
  - "ISCA2024"
  - "Nonvolatile Memory"
  - "Persistence"
  - "Compilers"
---

# Compiler-Directed Whole-System Persistence

**中文标题：** 编译器指导的全系统持久化

**所属 Session：** [Session 8B](index.md) · [ISCA 2024](../index.md)

**作者：** Jianping Zeng, Tong Zhang, Changhee Jung

**来源：** ISCA 2024，pp. 961–977；[DOI](https://doi.org/10.1109/ISCA59077.2024.00074)

## 英文摘要

Nonvolatile memory (NVM) technologies have gained increasing attention thanks to their density and durability benefits. However, leveraging NVM can cause a crash consistency issue. For example, if a younger store is evicted (persisted) to NVM from volatile caches before an older one and power failure occurs in between, it might be impossible to correctly resume the interrupted program in the wake of the failure. Traditionally, addressing this issue involves expensive persist barriers for enforcing the original store order, which not only incurs a high run-time overhead but also places a significant burden on users due to the difficulty of persistent programming. To this end, this paper presents cWSP, compiler/architecture co-design for lightweight yet performant whole-system persistence (WSP). In particular, cWSP compiler partitions not only user applications but also OS and run-time libraries into a series of recoverable regions (epochs), thus enabling persistence and crash consistency for the entire software stack. To achieve high-performance crash consistency, cWSP leverages advanced compiler optimizations for checkpointing a minimal set of registers and proposes simple hardware support for expediting data persistence on the cheap. Experimental results with 37 applications from SPEC CPU2006/2017, DOE Mini-apps, SPLASH3, WHISPER, and STAMP, show that cWSP incurs an average run-time overhead of 6%, outperforming the state-of-the-art work with a significant margin.

## 中文摘要

非易失性存储器（NVM）技术因其密度与耐久性优势而受到越来越多的关注。然而，利用 NVM 可能引发崩溃一致性（crash consistency）问题。例如，若一个较新的存储（store）先于一个较旧的存储从易失性缓存中被逐出（持久化）到 NVM，且在该过程中发生掉电，那么在故障之后可能无法正确地恢复被中断的程序。传统上，解决该问题需要采用开销高昂的持久化屏障（persist barrier）来强制保持原有的存储顺序，这不仅带来很高的运行时开销，而且由于持久化编程的难度，还给用户造成了沉重负担。为此，本文提出 cWSP，一种面向轻量级且高性能的全系统持久化（WSP）的编译器/体系结构协同设计。具体而言，cWSP 编译器不仅将用户应用程序，还将操作系统和运行时库划分为一系列可恢复区域（纪元，epochs），从而为整个软件栈实现持久化与崩溃一致性。为实现高性能的崩溃一致性，cWSP 利用先进的编译器优化对最小规模的寄存器集合进行检查点（checkpointing）保存，并提出简单的硬件支持，以低成本加速数据持久化。基于来自 SPEC CPU2006/2017、DOE Mini-apps、SPLASH3、WHISPER 和 STAMP 的 37 个应用的实验结果表明，cWSP 的平均运行时开销为 6%，以显著优势优于当前最先进的工作。

## 英文关键词

（原文未给出关键词）

## 中文关键词

非易失性存储器；崩溃一致性；全系统持久化；检查点；编译器与体系结构协同设计

[返回 Session 8B](index.md) · [ISCA 2024 主页](../index.md)
