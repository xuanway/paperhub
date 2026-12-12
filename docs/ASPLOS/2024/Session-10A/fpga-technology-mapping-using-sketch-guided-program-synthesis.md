---
title: "FPGA Technology Mapping Using Sketch-Guided Program Synthesis"
description: "ASPLOS 2024 · Session 10A · 使用草图引导的程序综合进行 FPGA 工艺映射"
tags:
  - "ASPLOS2024"
  - "FPGA technology mapping"
  - "sketch-guided program synthesis"
  - "DSP mapping"
---

# FPGA Technology Mapping Using Sketch-Guided Program Synthesis

**中文标题：** 使用草图引导的程序综合进行 FPGA 工艺映射

**所属 Session：** [Session 10A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Gus Henry Smith, Benjamin Kushigian, Vishal Canumalla, Andrew Cheung, Steven Lyubomirsky, Sorawee Porncharoenwase, René Just, Gilbert Louis Bernstein, Zachary Tatlock

**来源：** ASPLOS 2024 第 2 卷，pp. 416–432；[DOI](https://doi.org/10.1145/3620665.3640387)

## 英文摘要

FPGA technology mapping is the process of implementing a hardware design expressed in high-level HDL (hardware design language) code using the low-level, architecture-specific primitives of the target FPGA. As FPGAs become increasingly heterogeneous, achieving high performance requires hardware synthesis tools that better support mapping to complex, highly configurable primitives like digital signal processors (DSPs). Current tools support DSP mapping via handwritten special-case mapping rules, which are laborious to write, error-prone, and often overlook mapping opportunities. We introduce Lakeroad, a principled approach to technology mapping via sketch-guided program synthesis. Lakeroad leverages two techniques—architecture-independent sketch templates and semantics extraction from HDL—to provide extensible technology mapping with stronger correctness guarantees and higher coverage of mapping opportunities than state-of-the-art tools. Across representative microbenchmarks, Lakeroad produces 2–3.5× the number of optimal mappings compared to proprietary state-of-the-art tools and 6–44× the number of optimal mappings compared to popular open-source tools, while also providing correctness guarantees not given by any other tool. Figure 1. Even given a simple input design (input 1), the state-of-the-art (SOTA) hardware synthesis tool for Xilinx FPGAs frequently fails to efficiently use programmable primitives like DSPs. Lakeroad, on the other hand, can utilize all features of programmable primitives given just a short description of an FPGA architecture (input 2) and the vendor-provided simulation models of the primitive (input 3).

## 中文摘要

FPGA 工艺映射（technology mapping）是把以高层 HDL（硬件设计语言）代码表达的硬件设计，用目标 FPGA 低层、特定架构的原语实现的过程。随着 FPGA 日益异构，要获得高性能就需要硬件综合工具更好地支持映射到复杂、高度可配置的原语（如数字信号处理器 DSP）。现有工具通过手写的特例映射规则来支持 DSP 映射，这些规则编写费力、容易出错，而且常常错过映射机会。我们提出 Lakeroad，一种通过草图引导的程序综合来进行工艺映射的原则性方法。Lakeroad 利用两项技术——与架构无关的草图模板以及从 HDL 中提取语义——来提供可扩展的工艺映射，相比最先进的工具具有更强的正确性保证和更高的映射机会覆盖率。在具有代表性的微基准上，Lakeroad 产生的最优映射数量是专有最先进工具的 2–3.5×，是流行开源工具的 6–44×，同时还提供了其他任何工具都不具备的正确性保证。图 1. 即便给定一个简单的输入设计（输入 1），面向 Xilinx FPGA 的最先进（SOTA）硬件综合工具也常常无法高效利用 DSP 之类的可编程原语。相反，Lakeroad 只需一段简短的 FPGA 架构描述（输入 2）以及厂商提供的原语仿真模型（输入 3），就能利用可编程原语的全部特性。

## 英文关键词

FPGA technology mapping ; sketch-guided program synthesis ; DSP mapping ; hardware synthesis ; correctness guarantees

## 中文关键词

FPGA 工艺映射；草图引导的程序综合；DSP 映射；硬件综合；正确性保证

[返回 Session 10A](index.md) · [ASPLOS 2024 主页](../index.md)