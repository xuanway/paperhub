---
title: "Plankton: Reconciling Binary Code and Debug Information"
description: "ASPLOS 2024 · Session 2A · Plankton：调和二进制代码与调试信息"
tags:
  - "ASPLOS2024"
  - "binary lifting"
  - "static analysis"
  - "LLVM IR"
---

# Plankton: Reconciling Binary Code and Debug Information

**中文标题：** Plankton：调和二进制代码与调试信息

**所属 Session：** [Session 2A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Anshunkang Zhou, Chengfeng Ye, Heqing Huang, Yuandao Cai, Charles Zhang

**来源：** ASPLOS 2024 第 2 卷，pp. 912–928；[DOI](https://doi.org/10.1145/3620665.3640382)

## 英文摘要

Static analysis has been widely used in large-scale software defect detection. Despite recent advances, it is still not practical enough because it requires compilation interference to obtain analyzable code. Directly translating the binary code using a binary lifter mitigates this practicality problem by being non-intrusive to the building system. However, existing binary lifters cannot produce precise enough code for rigorous static analysis even in the presence of the debug information. In this paper, we propose a new binary lifter Plankton together with two new algorithms that can fill the gaps between the low- and high-level code to produce high-quality LLVM intermediate representations (IRs) from binaries with debug information, enabling full-fledged static analysis with minor precision loss. Plankton shows comparable static analysis results with traditional compilation interference solutions, producing only 17.2% differences while being much more practical, outperforming existing lifters by 76.9% on average.

## 中文摘要

静态分析已被广泛用于大规模软件缺陷检测。尽管近来取得了进展，它仍然不够实用，因为需要编译期干预才能获得可分析的代码。使用二进制提升器（binary lifter）直接翻译二进制代码，通过对构建系统非侵入的方式缓解了这一实用性问题。然而，即使存在调试信息，现有的二进制提升器也无法产生足够精确的代码以进行严格的静态分析。在本文中，我们提出一个新的二进制提升器 Plankton，以及两种新算法，它们能够填补低层代码与高层代码之间的鸿沟，从带有调试信息的二进制中产生高质量的 LLVM 中间表示（IR），从而以很小的精度损失支撑完整的静态分析。Plankton 展现出与传统的编译期干预方案相当的静态分析结果，差异仅为 17.2%，同时实用性强得多，平均优于现有提升器 76.9%。

## 英文关键词

binary lifting ; static analysis ; LLVM IR ; debug information ; software defect detection

## 中文关键词

二进制提升；静态分析；LLVM IR；调试信息；软件缺陷检测

[返回 Session 2A](index.md) · [ASPLOS 2024 主页](../index.md)