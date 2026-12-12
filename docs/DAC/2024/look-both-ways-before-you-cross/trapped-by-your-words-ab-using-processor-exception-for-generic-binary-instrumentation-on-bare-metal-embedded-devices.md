---
title: "Trapped by Your WORDs: (Ab)using Processor Exception for Generic Binary Instrumentation on Bare-metal Embedded Devices"
description: "DAC 2024 · "Look Both Ways Before You Cross" · 被 WORD 所困：（滥）用处理器异常实现裸机嵌入式固件的二进制插桩"
tags:
  - "DAC2024"
  - "Embedded System Security"
  - "Binary Rewriting"
  - "Bare-metal Firmware"
---

# Trapped by Your WORDs: (Ab)using Processor Exception for Generic Binary Instrumentation on Bare-metal Embedded Devices

**中文标题：** 被 WORD 所困：（滥）用处理器异常实现裸机嵌入式固件的二进制插桩

**所属 Session：** ["Look Both Ways Before You Cross"](index.md) · [DAC 2024](../index.md)

**作者：** Shipei Qu, Xiaolin Zhang, Chi Zhang, Dawu Gu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a285；[DOI](https://doi.org/10.1145/3649329.3655687)

## 英文摘要

Analyzing the security of closed-source drivers and libraries in embedded systems holds significant importance, given their fundamental role in the supply chain. Unlike x86, embedded platforms lack comprehensive binary manipulating tools, making it difficult for researchers and developers to effectively detect and patch security issues in such closed-source components. Existing works either depend on full-fledged operating system features or suffer from tedious corner cases, restricting their application to bare-metal firmware prevalent in embedded environments. In this paper, we present PIFER (Practical Instrumenting Framework for Embedded fiRmware) that enables general and fine-grained static binary instrumentation for embedded bare-metal firmware. By abusing the built-in hardware exception-handling mechanism of the embedded processors, PIFER can perform instrumentation on arbitrary target addresses. Additionally, We propose an instruction translation-based scheme to guarantee the correct execution of the original firmware after patching. We evaluate PIFER against real-world, complex firmware, including Zephyr RTOS, CoreMark benchmark, and a close-sourced commercial product. The results indicate that PIFER correctly instrumented 98.9% of the instructions. Further, a comprehensive performance evaluation was conducted, demonstrating the practicality and efficiency of our work.

## 中文摘要

分析嵌入式系统中闭源驱动与库的安全性具有重要意义，因为它们在供应链中扮演着基础性角色。与 x86 不同，嵌入式平台缺乏完备的二进制操作工具，这使得研究人员与开发者难以有效检测并修补此类闭源组件中的安全问题。已有工作要么依赖功能完备的操作系统特性，要么受困于繁琐的边界情形，从而限制了其在嵌入式环境中普遍存在的裸机固件上的应用。本文提出 PIFER（Practical Instrumenting Framework for Embedded fiRmware，面向嵌入式固件的实用插桩框架），可为嵌入式裸机固件实现通用且细粒度的静态二进制插桩。通过滥用嵌入式处理器内置的硬件异常处理机制，PIFER 能够在任意目标地址上执行插桩。此外，我们提出一种基于指令翻译的方案，以保证修补后原始固件仍能正确执行。我们针对真实场景中的复杂固件对 PIFER 进行了评估，包括 Zephyr RTOS、CoreMark 基准测试以及一款闭源商业产品。结果表明，PIFER 对 98.9% 的指令实现了正确插桩。进一步，我们开展了全面的性能评估，证明了本工作的实用性与高效性。

## 英文关键词

Embedded System Security ; Binary Rewriting ; Bare-metal Firmware ; Hardware Exception Handling ; Static Binary Instrumentation

## 中文关键词

嵌入式系统安全；二进制重写；裸机固件；硬件异常处理；静态二进制插桩

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
