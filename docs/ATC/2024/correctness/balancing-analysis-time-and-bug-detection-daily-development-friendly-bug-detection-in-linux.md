---
title: "Balancing Analysis Time and Bug Detection: Daily Development-friendly Bug Detection in Linux"
description: "ATC 2024 · Correctness · 平衡分析时间与缺陷检测：面向日常开发的 Linux 缺陷检测"
tags:
  - "ATC2024"
  - "bug detection"
  - "static analysis"
  - "Linux kernel"
---

# Balancing Analysis Time and Bug Detection: Daily Development-friendly Bug Detection in Linux

**中文标题：** 平衡分析时间与缺陷检测：面向日常开发的 Linux 缺陷检测

**所属 Session：** [Correctness](index.md) · [ATC 2024](../index.md)

**作者：** Keita Suzuki, Kenta Ishiguro, Kenji Kono

**来源：** ATC 2024，pp. 493–508；[官方页面](https://www.usenix.org/conference/atc24/presentation/suzuki)

## 英文摘要

Linux, a battle-tested codebase, is known to suffer from many bugs despite its extensive testing mechanisms. While many of these bugs require domain-specific knowledge for detection, a significant portion matches well-known bug patterns. Even though these bugs can be found with existing tools, our simple check of Linux kernel patches suggests that these tools are not used much in the developer's daily workflow. The lack of usage is probably due to the well-known trade-off between analysis time and bug detection capabilities: tools typically employ complex analysis to effectively and comprehensively find bugs in return for a long analysis time, or focus on a short analysis time by only employing elementary analyses and thus can only find a very limited number of bugs. Ideally, developers expect the tools to incur short analysis time, while still finding many bugs to use them in daily development. This paper explores an approach that balances this tradeoff by focusing on bugs that can be found with less computationally-complex analysis methods, and limiting the scope to each source code. To achieve this, we propose a combination of computationally lightweight analyses and demonstrate our claim by designing FiTx, a framework for generating daily development-friendly bug checkers that focus on well-known patterns. Despite its simplicity, FiTx successfully identified 47 new bugs in the Linux kernel version 5.15 within 2.5 hours, outperforming Clang Static Analyzer and CppCheck in both speed and bug detection. It demonstrates that focusing on less complex bug patterns can still significantly contribute to the improvement of codebase health. FiTx can be embedded into the daily development routine, enabling early bug detection without sacrificing developers' time.

## 中文摘要

Linux 是一个久经考验的代码库，但尽管有大量测试机制，仍已知存在许多缺陷。虽然其中许多缺陷需要领域特定知识才能检出，但相当一部分符合众所周知的缺陷模式。即便这些缺陷可用现有工具发现，我们对 Linux 内核补丁的简单检查表明，这些工具在开发者的日常工作流中并未被广泛使用。使用不足可能源于众所周知的分析时间与缺陷检测能力之间的权衡：工具通常采用复杂分析以有效且全面地发现缺陷，代价是漫长的分析时间；或者只采用基本分析以缩短分析时间，因而只能发现非常有限的缺陷。理想情况下，开发者希望工具的分析时间短，同时仍能发现许多缺陷，以便在日常开发中使用。本文探索一种平衡该权衡的方法，聚焦于用计算复杂度较低的分析方法即可发现的缺陷，并把范围限制在单个源代码文件内。为此，我们提出一种轻量级分析的组合，并通过设计 FiTx 来验证我们的主张，FiTx 是一个用于生成面向日常开发友好、聚焦众所周知模式的缺陷检查器的框架。尽管方法简单，FiTx 在 2.5 小时内成功在 Linux 内核 5.15 版本中识别出 47 个新缺陷，在速度与缺陷检测两方面均优于 Clang Static Analyzer 与 CppCheck。这表明聚焦不那么复杂的缺陷模式仍能显著促进代码库健康的改善。FiTx 可嵌入日常开发流程，在不牺牲开发者时间的前提下实现早期缺陷检测。

## 英文关键词

bug detection ; static analysis ; Linux kernel ; analysis time ; bug patterns

## 中文关键词

缺陷检测；静态分析；Linux 内核；分析时间；缺陷模式

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
