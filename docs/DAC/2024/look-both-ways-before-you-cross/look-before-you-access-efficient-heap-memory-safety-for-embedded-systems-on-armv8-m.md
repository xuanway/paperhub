---
title: "Look Before You Access: Efficient Heap Memory Safety for Embedded Systems on ARMv8-M"
description: "DAC 2024 · "Look Both Ways Before You Cross" · 先检查再访问：ARMv8-M 上嵌入式系统的高效堆内存安全"
tags:
  - "DAC2024"
  - "Heap Memory Safety"
  - "ARMv8-M"
  - "TT Instructions"
---

# Look Before You Access: Efficient Heap Memory Safety for Embedded Systems on ARMv8-M

**中文标题：** 先检查再访问：ARMv8-M 上嵌入式系统的高效堆内存安全

**所属 Session：** ["Look Both Ways Before You Cross"](index.md) · [DAC 2024](../index.md)

**作者：** Jeonghwan Kang, Jaeyeol Park, Jiwon Seo, Donghyun Kwon

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a215；[DOI](https://doi.org/10.1145/3649329.3655949)

## 英文摘要

Numerous embedded systems utilize firmware written in memoryunsafe C/C++. So, the firmware may exhibit spatial memory vulnerabilities, such as buffer overflows, which, if exploited by an attacker, can lead to various software attacks. While several studies have proposed defenses against these memory vulnerabilities, they often introduce significant performance and memory overhead or are impractical for application in embedded systems. In this paper, we introduce micro-fat pointer, a novel solution for heap memory safety for embedded systems. Notably, micro-fat pointer leverages TT instructions newly introduced in ARMv8-M to implement an efficient bounds-checking mechanism. Our evaluation results demonstrate that micro-fat pointer exhibits a 41% performance improvement compared to the existing state-of-the-art heap memory safety solution.

## 中文摘要

大量嵌入式系统使用以内存不安全的 C/C++ 编写的固件。因此，这些固件可能存在空间内存漏洞，例如缓冲区溢出；若被攻击者利用，可导致多种软件攻击。尽管已有若干研究提出了针对这些内存漏洞的防御方法，但它们往往引入显著的性能与内存开销，或在嵌入式系统中不具实用性。本文提出 micro-fat pointer，一种面向嵌入式系统堆内存安全的新颖解决方案。值得注意的是，micro-fat pointer 利用 ARMv8-M 中新引入的 TT 指令来实现高效的边界检查机制。我们的评估结果表明，与现有最先进的堆内存安全方案相比，micro-fat pointer 取得了 41% 的性能提升。

## 英文关键词

Heap Memory Safety ; ARMv8-M ; TT Instructions ; Bounds Checking ; Micro-Fat Pointer

## 中文关键词

堆内存安全；ARMv8-M；TT 指令；边界检查；微胖指针（micro-fat pointer）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
