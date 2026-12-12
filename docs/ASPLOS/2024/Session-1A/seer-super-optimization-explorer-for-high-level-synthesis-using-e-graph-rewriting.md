---
title: "SEER: Super-Optimization Explorer for High-Level Synthesis using E-graph Rewriting"
description: "ASPLOS 2024 · Session 1A · SEER：基于 E-graph 重写的高层次综合超级优化探索器"
tags:
  - "ASPLOS2024"
  - "high-level synthesis"
  - "e-graph rewriting"
  - "super-optimization"
---

# SEER: Super-Optimization Explorer for High-Level Synthesis using E-graph Rewriting

**中文标题：** SEER：基于 E-graph 重写的高层次综合超级优化探索器

**所属 Session：** [Session 1A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jianyi Cheng, Samuel Coward, Lorenzo Chelini, Rafael Barbalho, Theo Drane

**来源：** ASPLOS 2024 第 2 卷，pp. 1029–1044；[DOI](https://doi.org/10.1145/3620665.3640392)

## 英文摘要

High-level synthesis (HLS) is a process that automatically translates a software program in a high-level language into a low-level hardware description. However, the hardware designs produced by HLS tools still suffer from a significant performance gap compared to manual implementations. This is because the input HLS programs must still be written using hardware design principles. Existing techniques either leave the program source unchanged or perform a fixed sequence of source transformation passes, potentially missing opportunities to find the optimal design. We propose a super-optimization approach for HLS that automatically rewrites an arbitrary software program into efficient HLS code that can be used to generate an optimized hardware design. We developed a toolflow named SEER, based on the e-graph data structure, to efficiently explore equivalent implementations of a program at scale. SEER provides an extensible framework, orchestrating existing software compiler passes and hardware optimizers. Our work is the first attempt to exploit e-graph rewriting for large software compiler frameworks, such as MLIR. Across a set of open-source benchmarks, we show that SEER achieves up to 38× the performance within 1.4× the area of the original program. Via an Intel-provided case study, SEER demonstrates the potential to outperform manually optimized designs produced by hardware experts.

## 中文摘要

高层次综合（HLS）是一个将高级语言编写的软件程序自动翻译为低层硬件描述的过程。然而，HLS 工具产生的硬件设计相比手工实现仍存在显著的性能差距。这是因为输入的 HLS 程序仍然必须按照硬件设计原则来编写。现有技术要么让程序源码保持不变，要么执行固定顺序的源码变换流程，从而可能错过找到最优设计的机会。我们提出一种面向 HLS 的超级优化方法，可自动将任意软件程序重写为高效的 HLS 代码，进而用于生成优化的硬件设计。我们开发了名为 SEER 的工具流，它基于 e-graph 数据结构，能够大规模地高效探索程序的等价实现。SEER 提供了一个可扩展的框架，用于编排已有的软件编译器 pass 与硬件优化器。我们的工作是首次尝试将 e-graph 重写用于 MLIR 等大型软件编译器框架。在一组开源基准测试上，我们表明 SEER 在原程序 1.4× 的面积内实现了最高 38× 的性能。通过一个由 Intel 提供的案例研究，SEER 展示了超越硬件专家手工优化设计的潜力。

## 英文关键词

high-level synthesis ; e-graph rewriting ; super-optimization ; MLIR ; design space exploration

## 中文关键词

高层次综合；e-graph 重写；超级优化；MLIR；设计空间探索

[返回 Session 1A](index.md) · [ASPLOS 2024 主页](../index.md)