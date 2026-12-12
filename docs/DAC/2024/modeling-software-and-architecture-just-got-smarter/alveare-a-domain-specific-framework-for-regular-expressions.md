---
title: "ALVEARE: a Domain-Specific Framework for Regular Expressions"
description: "DAC 2024 · Modeling, Software, and Architecture Just Got Smarter · ALVEARE：面向正则表达式的领域特定框架"
tags:
  - "DAC2024"
  - "Regular Expressions"
  - "Domain-Specific Architecture"
  - "Domain-Specific Language"
---

# ALVEARE: a Domain-Specific Framework for Regular Expressions

**中文标题：** ALVEARE：面向正则表达式的领域特定框架

**所属 Session：** [Modeling, Software, and Architecture Just Got Smarter](index.md) · [DAC 2024](../index.md)

**作者：** Filippo Carloni, Davide Conficconi, Marco D. Santambrogio

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a155；[DOI](https://doi.org/10.1145/3649329.3657378)

## 英文摘要

Regular Expression (RE) matching enables the identification of patterns in datastreams of heterogeneous fields ranging from proteomics to computer security. These scenarios require massive data analysis that, combined with the high data dependency of the REs, leads to long computational times and high energy consumption. Currently, RE engines rely on either (1) flexibility in run-time RE changes and broad operators support impairing performance or (2) fixed high-performing accelerators implementing few simple RE operators. To overcome these limitations, we propose ALVEARE: a hardware-software approach combining a Domain-Specific Language (DSL) with an embedded Domain-Specific Architecture. We exploit REs as a DSL by translating them into flexible executables through our RISC-based Instruction Set Architecture that expresses from simple to advanced primitives. Then, we design a speculationbased microarchitecture to execute real benchmarks efficiently. ALVEARE provides RE-domain flexibility and broad operators' support and achieves up to 34× speedup and 57× energy efficiency improvements against the state-of-the-art RE2 and Bluefield DPU 2 with its RE accelerator.

## 中文摘要

正则表达式（RE）匹配能够从蛋白质组学到计算机安全等异构字段的数据流中识别模式。这些场景需要海量数据分析，加之 RE 的高数据依赖性，导致计算时间长且能耗高。目前，RE 引擎要么依赖（1）运行时可变的 RE 与广泛算子支持的灵活性，却损害了性能；要么（2）实现少量简单 RE 算子的固定高性能加速器。为克服这些局限，我们提出 ALVEARE：一种将领域特定语言（DSL）与嵌入式领域特定架构相结合的软硬件协同方法。我们将 RE 作为 DSL，通过基于 RISC 的指令集架构将其转换为灵活的可执行代码，该 ISA 能够表达从简单到高级的原语。随后，我们设计了一种基于推测的微架构，以高效执行真实基准测试。ALVEARE 提供了 RE 领域的灵活性和广泛的算子支持，与最先进的 RE2 以及配备 RE 加速器的 Bluefield DPU 2 相比，分别实现了最高 34× 的加速和 57× 的能效提升。

## 英文关键词

Regular Expressions ; Domain-Specific Architecture ; Domain-Specific Language ; RISC instruction set architecture ; speculation-based microarchitecture

## 中文关键词

正则表达式；领域特定架构；领域特定语言；RISC 指令集架构；基于推测的微架构

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
