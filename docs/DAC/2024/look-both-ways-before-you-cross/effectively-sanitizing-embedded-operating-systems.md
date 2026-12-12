---
title: "Effectively Sanitizing Embedded Operating Systems"
description: "DAC 2024 · "Look Both Ways Before You Cross" · 有效地对嵌入式操作系统进行净化检测"
tags:
  - "DAC2024"
  - "Embedded Operating Systems"
  - "Sanitizer"
  - "Dynamic Instrumentation"
---

# Effectively Sanitizing Embedded Operating Systems

**中文标题：** 有效地对嵌入式操作系统进行净化检测

**所属 Session：** ["Look Both Ways Before You Cross"](index.md) · [DAC 2024](../index.md)

**作者：** Jianzhong Liu, Yuheng Shen, Yiru Xu, Hao Sun, Heyuan Shi, Yu Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a117；[DOI](https://doi.org/10.1145/3649329.3658490)

## 英文摘要

Embedded operating systems, considering their widespread use in security-critical applications, are not effectively tested with sanitizers to effectively root out bugs. Sanitizers provide a means to detect bugs that are not visible directly through exceptional or erroneous behaviors, thus uncovering more potent bugs during testing. In this paper, we propose EmbSan, an embedded systems sanitizer for a diverse range of embedded operating system firmware through the use of dynamic instrumentation of sanitizer facilities and de-coupled on-host runtime libraries. This allows us to perform sanitation for multiple embedded OSs during fuzzing, such as many Embedded Linux-based firmware, various FreeRTOS firmware, and detect actual bugs within them. We evaluated EmbSan's effectiveness on firmware images based on Embedded Linux, FreeRTOS, LiteOS, and VxWorks. Our results show that EmbSan can detect the same criteria of actual bugs found in the Embedded Linux kernel as reference implementations of KASAN, and exhibits a slowdown of 2.2× to 3. 2× and 5. 2× to 5.7× for KASAN and KCSAN, respectively, which is on par with established kernel sanitizers. EmbSan and embedded OS fuzzers also found a total of 41 new bugs in Embedded Linux, FreeRTOS, LiteOS and VxWorks.

## 中文摘要

嵌入式操作系统因其在安全关键应用中的广泛使用，尚未通过净化器（sanitizer）得到有效测试以彻底根除缺陷。净化器提供了一种检测无法直接通过异常或错误行为显现的缺陷的手段，从而在测试过程中揭示更具危害性的缺陷。本文提出 EmbSan，一种面向多样化嵌入式操作系统固件的嵌入式系统净化器，它通过净化设施的动态插桩以及解耦的宿主机端运行时库来实现。这使我们能够在模糊测试期间对多种嵌入式操作系统进行净化检测，例如众多基于 Embedded Linux 的固件、各类 FreeRTOS 固件，并检测其中的真实缺陷。我们在基于 Embedded Linux、FreeRTOS、LiteOS 和 VxWorks 的固件镜像上评估了 EmbSan 的有效性。结果表明，EmbSan 能够检测出与 KASAN 参考实现所发现的 Embedded Linux 内核真实缺陷相同的判定标准，并分别表现出 2.2× 至 3.2×（KASAN）和 5.2× 至 5.7×（KCSAN）的减速，与成熟的内核净化器水平相当。EmbSan 与嵌入式操作系统模糊测试器还在 Embedded Linux、FreeRTOS、LiteOS 和 VxWorks 中共发现 41 个新缺陷。

## 英文关键词

Embedded Operating Systems ; Sanitizer ; Dynamic Instrumentation ; Firmware Fuzzing ; KASAN

## 中文关键词

嵌入式操作系统；净化器；动态插桩；固件模糊测试；KASAN

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
