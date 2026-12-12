---
title: "UBFuzz: Finding Bugs in Sanitizer Implementations"
description: "ASPLOS 2024 · Session 6A · UBFuzz：发现 sanitizer 实现中的缺陷"
tags:
  - "ASPLOS2024"
  - "Undefined Behavior"
  - "Sanitizer"
  - "Compiler"
---

# UBFuzz: Finding Bugs in Sanitizer Implementations

**中文标题：** UBFuzz：发现 sanitizer 实现中的缺陷

**所属 Session：** [Session 6A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Shaohua Li, Zhendong Su

**来源：** ASPLOS 2024 第 1 卷，pp. 435–449；[DOI](https://doi.org/10.1145/3617232.3624874)

## 英文摘要

In this paper, we propose a testing framework for validating sanitizer implementations in compilers. Our core components are (1) a program generator specifically designed for producing programs containing undefined behavior (UB), and (2) a novel test oracle for sanitizer testing. The program generator employs Shadow Statement Insertion, a general and effective approach for introducing UB into a valid seed program. The generated UB programs are subsequently utilized for differential testing of multiple sanitizer implementations. Nevertheless, discrepant sanitizer reports may stem from either compiler optimization or sanitizer bugs. To accurately determine if a discrepancy is caused by sanitizer bugs, we introduce a new test oracle called crash-site mapping. We have incorporated our techniques into UBfuzz, a practical tool for testing sanitizers. Over a five-month testing period, UBfuzz successfully found 31 bugs in both GCC and LLVM sanitizers. These bugs reveal the serious false negative problems in sanitizers, where certain UBs in programs went unreported. This research paves the way for further investigation in this crucial area of study.

## 中文摘要

本文提出一个用于验证编译器中 sanitizer 实现的测试框架。我们的核心组件是（1）一个专门设计用于生成包含未定义行为（UB）的程序的程序生成器，以及（2）一个用于 sanitizer 测试的新颖测试判定器（test oracle）。该程序生成器采用影子语句插入（Shadow Statement Insertion），这是一种向有效种子程序中引入 UB 的通用且有效的方法。生成的 UB 程序随后被用于对多个 sanitizer 实现进行差分测试。然而，不一致的 sanitizer 报告可能源自编译器优化，也可能源自 sanitizer 缺陷。为了准确判断某个不一致是否由 sanitizer 缺陷导致，我们引入一种名为崩溃点映射（crash-site mapping）的新测试判定器。我们已将相关技术集成到 UBfuzz——一个用于测试 sanitizer 的实用工具中。在为期五个月的测试期内，UBfuzz 在 GCC 与 LLVM 的 sanitizer 中成功发现 31 个缺陷。这些缺陷揭示了 sanitizer 中严重的漏报问题，即程序中的某些 UB 未被报告。本研究为这一关键研究领域的进一步探索铺平了道路。

## 英文关键词

Undefined Behavior ; Sanitizer ; Compiler ; Program Generation ; Fuzzing

## 中文关键词

未定义行为；Sanitizer；编译器；程序生成；模糊测试

[返回 Session 6A](index.md) · [ASPLOS 2024 主页](../index.md)