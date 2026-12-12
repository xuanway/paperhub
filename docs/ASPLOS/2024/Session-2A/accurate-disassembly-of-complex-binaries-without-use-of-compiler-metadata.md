---
title: "Accurate Disassembly of Complex Binaries Without Use of Compiler Metadata"
description: "ASPLOS 2024 · Session 2A · 无需编译器元数据的复杂二进制精确反汇编"
tags:
  - "ASPLOS2024"
  - "binary disassembly"
  - "embedded data"
  - "stripped binaries"
---

# Accurate Disassembly of Complex Binaries Without Use of Compiler Metadata

**中文标题：** 无需编译器元数据的复杂二进制精确反汇编

**所属 Session：** [Session 2A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Soumyakant Priyadarshan, Huan Nguyen, R. Sekar

**来源：** ASPLOS 2024 第 4 卷，pp. 1–18；[DOI](https://doi.org/10.1145/3623278.3624766)

## 英文摘要

Accurate disassembly of stripped binaries is the first and foremost step in binary analysis, instrumentation and reverse engineering. Complex instruction sets such as the x86 pose major challenges in this context because it is very difficult to distinguish between code and embedded data. To make progress, many recent approaches have either made optimistic assumptions (e.g., absence of embedded data) or relied on additional compiler-generated metadata (e.g., relocation info and/or exception handling metadata). Unfortunately, many complex binaries do contain embedded data, while lacking the additional metadata needed by these techniques. We therefore present a novel approach for accurate disassembly that uses statistical properties of data to detect code, and behavioral properties of code to flag data. We present new static analysis and data-driven probabilistic techniques that are then combined using a prioritized error correction algorithm to achieve results that are 3× to 4× more accurate than the best previous results.

## 中文摘要

对已剥离符号的二进制进行精确反汇编，是二进制分析、插桩与逆向工程的首要且最重要的一步。像 x86 这样的复杂指令集在这方面带来了重大挑战，因为很难区分代码与嵌入数据。为了取得进展，近年来的许多方法要么做出乐观假设（例如不存在嵌入数据），要么依赖编译器生成的额外元数据（例如重定位信息和/或异常处理元数据）。不幸的是，许多复杂二进制确实包含嵌入数据，同时缺少这些技术所需额外元数据。因此，我们提出一种新的精确反汇编方法：利用数据的统计特性来检测代码，并利用代码的行为特性来标记数据。我们提出新的静态分析与数据驱动的概率方法，然后通过一个带优先级的纠错算法将它们组合起来，取得了比以往最佳结果精确 3× 到 4× 的效果。

## 英文关键词

binary disassembly ; embedded data ; stripped binaries ; static analysis ; error correction

## 中文关键词

二进制反汇编；嵌入数据；剥离符号的二进制；静态分析；纠错

[返回 Session 2A](index.md) · [ASPLOS 2024 主页](../index.md)