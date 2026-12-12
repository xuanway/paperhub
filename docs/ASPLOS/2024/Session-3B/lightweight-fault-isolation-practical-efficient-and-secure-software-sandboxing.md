---
title: "Lightweight Fault Isolation: Practical, Efficient, and Secure Software Sandboxing"
description: "ASPLOS 2024 · Session 3B · 轻量级故障隔离：实用、高效且安全的软件沙箱"
tags:
  - "ASPLOS2024"
  - "software-based fault isolation"
  - "sandboxing"
  - "ARM64"
---

# Lightweight Fault Isolation: Practical, Efficient, and Secure Software Sandboxing

**中文标题：** 轻量级故障隔离：实用、高效且安全的软件沙箱

**所属 Session：** [Session 3B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zachary Yedidia

**来源：** ASPLOS 2024 第 2 卷，pp. 649–665；[DOI](https://doi.org/10.1145/3620665.3640408)

## 英文摘要

Software-based fault isolation (SFI) is a longstanding technique that allows isolation of one or more processes from each other with minimal or no use of hardware protection mechanisms. The demand for SFI systems has been increasing due to the advent of cloud and serverless computing, which require systems to run untrusted code with low latency and low context switch times. SFI systems must optimize for a combination of performance, trusted code base (TCB) size, scalability, and implementation complexity. With the rise of ARM64 in both cloud and personal computers, we revisit classic SFI in the context of ARM64 and present a new multi-sandbox SFI scheme that is practical to implement, efficient, and maintains a small TCB. Our technique, called Lightweight Fault Isolation (LFI), supports tens of thousands of 4GiB sandboxes in a single address space and does full software isolation of loads, stores, and jumps with a runtime overhead of 7% on the compatible subset of the SPEC 2017 benchmark suite. In addition to providing low runtime and code size overheads compared to existing multi-sandbox systems, LFI is implemented independently of existing compiler toolchains, has a small static verifier to reduce TCB size, is hardened against basic Spectre attacks, and has broad software support, including for language mechanisms like exceptions and ISA features such as SIMD.

## 中文摘要

基于软件的故障隔离（SFI）是一项由来已久的技术，它允许在最少甚至完全不使用硬件保护机制的情况下，将一个或多个进程彼此隔离。由于云计算与无服务器计算的兴起，SFI 系统的需求不断增加，这些场景要求系统以低时延和低上下文切换时间运行不受信任的代码。SFI 系统必须综合优化性能、可信代码基（TCB）大小、可扩展性与实现复杂度。随着 ARM64 在云与个人计算机中的兴起，我们在 ARM64 背景下重新审视经典 SFI，并提出一种新的多沙箱 SFI 方案，它实现实用、高效并保持较小的 TCB。我们的技术名为轻量级故障隔离（LFI），在单一地址空间中支持数万个 4GiB 沙箱，并对加载、存储与跳转实现完全的软件隔离，在 SPEC 2017 基准套件的兼容子集上运行时开销为 7%。除相比现有多沙箱系统提供更低的运行时与代码体积开销外，LFI 独立于现有编译器工具链实现，具有一个用于减小 TCB 的小型静态验证器，针对基本的 Spectre 攻击进行了加固，并具有广泛的软件支持，包括异常等语言机制与 SIMD 等 ISA 特性。

## 英文关键词

software-based fault isolation ; sandboxing ; ARM64 ; trusted code base ; Spectre

## 中文关键词

基于软件的故障隔离；沙箱；ARM64；可信代码基；Spectre

[返回 Session 3B](index.md) · [ASPLOS 2024 主页](../index.md)