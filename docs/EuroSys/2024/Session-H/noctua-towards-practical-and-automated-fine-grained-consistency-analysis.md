---
title: "Noctua: Towards Practical and Automated Fine-grained Consistency Analysis"
description: "EuroSys 2024 · Session H · Noctua：迈向实用且自动化的细粒度一致性分析"
tags:
  - "EuroSys2024"
  - "Fine-grained distributed consistency"
  - "Program analysis"
  - "Consistency verification"
---

# Noctua: Towards Practical and Automated Fine-grained Consistency Analysis

**中文标题：** Noctua：迈向实用且自动化的细粒度一致性分析

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Kai Ma, Cheng Li（University of Science and Technology of China）；Enzuo Zhu（University of California, Riverside）；Ruichuan Chen（Nokia Bell Labs）；Feng Yan（University of Houston）；Kang Chen（Tsinghua University）

**来源：** EuroSys 2024，pp. 704–719；[DOI](https://doi.org/10.1145/3627703.3629570)

## 英文摘要

Relaxing strong consistency plays a vital role in achieving scalability and availability for geo-replicated web applications. However, making relaxation correct in modern implementations, typically written in dynamic languages and utilizing high-level object-oriented database abstractions, remains a challenge, despite the existence of numerous proposed analysis tools. Here, we present a fully automated verification framework Noctua for understanding fine-grained consistency semantics in web applications. At its core is a simple intermediate representation SOIR that bridges the semantic gaps between high-level languages, database interactions and SMT solver's verification. Noctua's lightweight program analyzer reuses the ability of the language runtime and framework to translate consistency-related effects and application invariants from codebases into SOIR code. Finally, Noctua's verification backend maps SOIR code into SMT verification conditions with a new SMT encoding that decouples order information and thus allows more database semantics to be covered. We have implemented Noctua for a popular dynamic language, Python, and evaluated its correctness and applicability with two synthetic and four existing Python web applications. The evaluation results highlight that Noctua is able to understand consistency semantics considerably fast from the real codebases with no user input. For synthetic applications that existing solutions can be applied, Noctua's delivered consistent analysis results.

## 中文摘要

放松强一致性对于地理复制的 Web 应用实现可扩展性与可用性起着至关重要的作用。然而，在现代实现（通常使用动态语言编写，并采用高层的面向对象数据库抽象）中让这种放松保持正确仍然是一项挑战，尽管已有大量被提出的分析工具。本文提出一个全自动的验证框架 Noctua，用于理解 Web 应用中的细粒度一致性语义。其核心是一个简单的中间表示 SOIR，它弥合了高层语言、数据库交互与 SMT 求解器验证之间的语义鸿沟。Noctua 的轻量级程序分析器复用了语言运行时与框架的能力，将代码库中与一致性相关的效果（effects）和应用不变式翻译为 SOIR 代码。最后，Noctua 的验证后端用一种新的 SMT 编码把 SOIR 代码映射为 SMT 验证条件，该编码将顺序信息解耦，从而能够覆盖更多的数据库语义。我们针对一种流行的动态语言 Python 实现了 Noctua，并用两个合成应用和四个现有的 Python Web 应用评估了其正确性与适用性。评估结果突显了：Noctua 能够在无需任何用户输入的情况下，相当快速地理解真实代码库中的一致性语义。对于现有方案可以适用的合成应用，Noctua 所交付的分析结果也是一致的。

## 英文关键词

Fine-grained distributed consistency; Program analysis; Consistency verification

## 中文关键词

细粒度分布式一致性；程序分析；一致性验证

## 代码与研究制品

- 代码仓库：[https://github.com/noctua-sys/noctua](https://github.com/noctua-sys/noctua)

以上入口来自论文正文或 Artifact 附录。

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
