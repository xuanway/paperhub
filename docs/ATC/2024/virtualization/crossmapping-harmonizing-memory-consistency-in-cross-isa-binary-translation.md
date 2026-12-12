---
title: "CrossMapping: Harmonizing Memory Consistency in Cross-ISA Binary Translation"
description: "ATC 2024 · Virtualization · CrossMapping：在跨 ISA 二进制翻译中协调内存一致性"
tags:
  - "ATC2024"
  - "binary translation"
  - "memory consistency"
  - "memory model"
---

# CrossMapping: Harmonizing Memory Consistency in Cross-ISA Binary Translation

**中文标题：** CrossMapping：在跨 ISA 二进制翻译中协调内存一致性

**所属 Session：** [Virtualization](index.md) · [ATC 2024](../index.md)

**作者：** Chen Gao, Xiangwei Meng, Wei Li, Jinhui Lai, Yiran Zhang, Fengyuan Ren

**来源：** ATC 2024，pp. 1013–1028；[官方页面](https://www.usenix.org/conference/atc24/presentation/gao-chen)

## 英文摘要

The increasing prevalence of new Instruction Set Architectures (ISAs) necessitates the migration of closed-source binary programs across ISAs. Dynamic Binary Translation (DBT) stands out as a crucial technology for the cross-ISA emulation of binary programs. However, due to the mismatch in memory consistency between guest ISA and host ISA, DBT systems face substantial challenges in guaranteeing correctness and translation performance for concurrent programs. Despite several attempts to bridge the memory inconsistency between guest and host ISA, prior work is either not universal for cross-ISA DBT systems or inefficient and even error-prone in translation. This work presents CrossMapping, a general primitive mapping framework to enhance existing DBT systems for crossISA translation. By harmonizing memory consistency across diverse ISAs, CrossMapping enables smooth cross-ISA translation and accomplishes correct emulation. CrossMapping introduces specification tables to describe memory models in a unified and precise format, which facilitates the derivation of concurrent primitive mapping schemes based on a convenient comparison and analysis of memory models. The correctness of cross-ISA emulation is guaranteed by harmoniously integrating the derived mapping schemes with existing DBT systems. We evaluate CrossMapping for x86, ARMv8, and RISC-V on top of QEMU using the PARSEC benchmark suite. The results show that the average performance improvement can reach 8.5% when emulating x86 on ARMv8 and 7.3% when emulating x86 on RISC-V.

## 中文摘要

新指令集架构（ISA）的日益普及使得闭源二进制程序需要跨 ISA 迁移。动态二进制翻译（DBT）是跨 ISA 模拟二进制程序的关键技术。然而，由于客户机 ISA 与宿主 ISA 之间内存一致性的不匹配，DBT 系统在保证并发程序的正确性和翻译性能方面面临重大挑战。尽管已有若干尝试来弥合客户机与宿主 ISA 之间的内存不一致，先前工作要么对跨 ISA DBT 系统不通用，要么在翻译中效率低下甚至容易出错。本工作提出 CrossMapping，一个通用的原语映射框架，用于增强现有 DBT 系统以进行跨 ISA 翻译。通过协调不同 ISA 之间的内存一致性，CrossMapping 实现了顺畅的跨 ISA 翻译并完成正确的模拟。CrossMapping 引入规范表（specification table），以统一且精确的格式描述内存模型，从而便于在方便地比较和分析内存模型的基础上推导并发原语映射方案。通过将推导出的映射方案与现有 DBT 系统协调集成，保证了跨 ISA 模拟的正确性。我们在 QEMU 之上使用 PARSEC 基准套件针对 x86、ARMv8 和 RISC-V 评估 CrossMapping。结果表明，在 ARMv8 上模拟 x86 时平均性能提升可达 8.5%，在 RISC-V 上模拟 x86 时可达 7.3%。

## 英文关键词

binary translation ; memory consistency ; memory model ; cross-ISA ; emulation

## 中文关键词

二进制翻译；内存一致性；内存模型；跨 ISA；模拟

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
