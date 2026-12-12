---
title: "A Midsummer Night’s Tree: Efficient and High Performance Secure SCM"
description: "ASPLOS 2024 · Session 10D · A Midsummer Night’s Tree：高效高性能的安全 SCM"
tags:
  - "ASPLOS2024"
  - "secure memory"
  - "storage class memory"
  - "Bonsai Merkle Tree"
---

# A Midsummer Night’s Tree: Efficient and High Performance Secure SCM

**中文标题：** A Midsummer Night’s Tree：高效高性能的安全 SCM

**所属 Session：** [Session 10D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Samuel Thomas, Kidus Workneh, Jac McCarty, Joseph Izraelevitz, Tamara Lehman, R. Iris Bahar

**来源：** ASPLOS 2024 第 3 卷，pp. 22–37；[DOI](https://doi.org/10.1145/3620666.3651354)

## 英文摘要

Secure memory is a highly desirable property to prevent memory corruption-based attacks. The emergence of nonvolatile, storage class memory (SCM) devices presents new challenges for secure memory. Metadata for integrity verification, organized in a Bonsai Merkle Tree (BMT), is cached on-chip in volatile caches, and may be lost on a power failure. As a consequence, care is required to ensure that metadata updates are always propagated into SCM. To optimize metadata updates, state-of-the-art approaches propose lazy update crash consistent metadata schemes. However, few consider the implications of their optimizations on on-chip area, which leads to inefficient utilization of scarce on-chip space. In this paper, we propose A Midsummer Night’s Tree (AMNT), a novel “tree within a tree” approach to provide crash consistent integrity with low run-time overhead while limiting on-chip area for security metadata. Our approach offloads the potential hardware complexity of our technique to software to keep area overheads low. Our proposed mechanism results in significant improvements (a 41% reduction in execution overhead on average versus the state-of-the-art) for in-memory storage applications while significantly reducing the required on-chip area to implement our protocol.

## 中文摘要

安全内存是防止基于内存破坏攻击的极为理想的特性。非易失的存储级内存（SCM）设备的出现为安全内存带来了新的挑战。用于完整性验证的元数据以 Bonsai Merkle 树（BMT）的形式组织，被缓存在片上的易失性缓存中，断电时可能丢失。因此，需要小心确保元数据更新始终被传播到 SCM 中。为优化元数据更新，最先进的方法提出了惰性更新的崩溃一致元数据方案。然而，很少有工作考虑其优化对片上面积的影响，从而导致稀缺的片上空间利用效率低下。本文提出 A Midsummer Night’s Tree（AMNT），一种新颖的“树中之树”（tree within a tree）方法，以较低的运行时开销提供崩溃一致的完整性，同时限制安全元数据的片上面积。我们的方法把该技术潜在的硬件复杂度转移到软件，以保持较低的面积开销。对于内存存储应用，我们提出的机制带来了显著改进（相较最先进方法平均减少 41% 的执行开销），同时显著降低了实现该协议所需的片上面积。

## 英文关键词

secure memory ; storage class memory ; Bonsai Merkle Tree ; crash consistency ; on-chip area

## 中文关键词

安全内存；存储级内存；Bonsai Merkle 树；崩溃一致性；片上面积

[返回 Session 10D](index.md) · [ASPLOS 2024 主页](../index.md)