---
title: "Kaleidoscope: Precise Invariant-Guided Pointer Analysis"
description: "ASPLOS 2024 · Session 4D · Kaleidoscope：精确的不变式引导指针分析"
tags:
  - "ASPLOS2024"
  - "pointer analysis"
  - "invariant-guided analysis"
  - "points-to sets"
---

# Kaleidoscope: Precise Invariant-Guided Pointer Analysis

**中文标题：** Kaleidoscope：精确的不变式引导指针分析

**所属 Session：** [Session 4D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Tapti Palit, Pedro Fonseca

**来源：** ASPLOS 2024 第 3 卷，pp. 561–576；[DOI](https://doi.org/10.1145/3620666.3651340)

## 英文摘要

Pointer analysis techniques are crucial for many software security mitigation approaches. However, these techniques suffer from imprecision; hence, the reported points-to sets are a superset of the actual points-to sets that can possibly form during program execution. To improve the precision of pointer analysis techniques, we propose Kaleidoscope. By using an invariant-guided optimistic (IGO) pointer analysis approach, Kaleidoscope makes optimistic assumptions during the pointer analysis that it later validates at runtime. If these optimistic assumptions do not hold true at runtime, Kaleidoscope falls back to an imprecise baseline analysis, thus preserving soundness. We show that Kaleidoscope reduces the average points-to set size by 13.15× across a set of 9 applications over the current state-of-the-art pointer analysis framework. Furthermore, we demonstrate how Kaleidoscope can implement control flow integrity (CFI) to increase the security of traditional CFI policies.

## 中文摘要

指针分析技术对许多软件安全缓解方法至关重要。然而，这些技术受制于不精确性；因此，所报告的指向集（points-to set）是程序执行期间可能形成的实际指向集的超集。为提升指针分析技术的精确性，我们提出 Kaleidoscope。通过采用不变式引导的乐观（invariant-guided optimistic，IGO）指针分析方法，Kaleidoscope 在指针分析期间做出乐观假设，并在运行时对这些假设进行验证。如果这些乐观假设在运行时并不成立，Kaleidoscope 会回退到不精确的基线分析，从而保持可靠性（soundness）。我们表明，在 9 个应用上，相比当前最先进的指针分析框架，Kaleidoscope 将平均指向集大小降低 13.15×。此外，我们演示了 Kaleidoscope 如何实现控制流完整性（CFI），以增强传统 CFI 策略的安全性。

## 英文关键词

pointer analysis ; invariant-guided analysis ; points-to sets ; control flow integrity ; program analysis

## 中文关键词

指针分析；不变式引导分析；指向集；控制流完整性；程序分析

[返回 Session 4D](index.md) · [ASPLOS 2024 主页](../index.md)