---
title: "Levioso: Efficient Compiler-Informed Secure Speculation"
description: "DAC 2024 · What's Your Best Side? · Levioso：高效的编译器信息辅助安全推测"
tags:
  - "DAC2024"
  - "Spectre"
  - "speculative execution"
  - "hardware/software co-design"
---

# Levioso: Efficient Compiler-Informed Secure Speculation

**中文标题：** Levioso：高效的编译器信息辅助安全推测

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Ali Hajiabadi, Archit Agarwal, Andreas Diavastos, Trevor E. Carlson

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a8；[DOI](https://doi.org/10.1145/3649329.3655894)

## 英文摘要

Spectre-type attacks have exposed a major class of vulnerabilities arising from speculative execution of instructions, the main performance enabler of modern CPUs. These attacks speculatively leak secrets that have been either speculatively loaded (seen in sandboxed programs) or non-speculatively loaded (seen in constant-time programs). Various hardware-only defenses have been proposed to mitigate both speculative and non-speculative secrets via all potential transmission channels. However, limited program knowledge is exposed to the hardware and these solutions conservatively restrict the execution of all instructions that can potentially leak. In this work, we show that not all instructions depend on older unresolved branches and they can safely execute without leaking speculative information. We present Levioso, a novel hardware/- software co-design, that provides comprehensive secure speculation guarantees while reducing performance overhead compared to existing defenses. Levioso informs the hardware about true branch dependencies and applies restrictions only when necessary. Our evaluations demonstrate that Levioso is able to significantly reduce the performance overhead compared to two prior defenses from 51% and 43% to just 23%.

## 中文摘要

Spectre 类攻击暴露了一大类由指令推测执行引发的漏洞，而推测执行正是现代 CPU 主要的性能来源。这些攻击会以推测方式泄露两类机密：被推测加载的机密（见于沙箱程序）以及被非推测加载的机密（见于常数时间程序）。已有各种仅依赖硬件的防御方案被提出，用以通过所有可能的传输信道缓解推测性与非推测性机密的泄露。然而，暴露给硬件的程序知识有限，这些方案会保守地限制所有可能泄露的指令的执行。在本工作中，我们表明并非所有指令都依赖于更早的未解析分支，它们可以安全执行而不会泄露推测信息。我们提出了 Levioso，一种新颖的硬件/软件协同设计，它在提供全面的安全推测保证的同时，较现有防御方案降低了性能开销。Levioso 将真实的分支依赖关系告知硬件，并仅在必要时施加限制。我们的评估表明，与先前两种防御方案相比，Levioso 能够将性能开销从 51% 和 43% 显著降至仅 23%。

## 英文关键词

Spectre ; speculative execution ; hardware/software co-design ; branch dependencies ; secure speculation

## 中文关键词

Spectre；推测执行；硬件/软件协同设计；分支依赖关系；安全推测

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
