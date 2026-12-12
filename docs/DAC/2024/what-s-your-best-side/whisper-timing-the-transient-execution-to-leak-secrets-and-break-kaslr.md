---
title: "Whisper: Timing the Transient Execution to Leak Secrets and Break KASLR"
description: "DAC 2024 · What's Your Best Side? · Whisper：对瞬时执行进行计时，以泄露机密并破解 KASLR"
tags:
  - "DAC2024"
  - "transient execution timing side channel"
  - "covert channel"
  - "KASLR"
---

# Whisper: Timing the Transient Execution to Leak Secrets and Break KASLR

**中文标题：** Whisper：对瞬时执行进行计时，以泄露机密并破解 KASLR

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Yu Jin, Chunlu Wang, Pengfei Qiu, Chang Liu, Yihao Yang, Hongpei Zheng, Yongqiang Lyu, Xiaoyong Li, Gang Qu, Dongsheng Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a188；[DOI](https://doi.org/10.1145/3649329.3656213)

## 英文摘要

The vulnerabilities of transient execution have been exploited in many side-channel attacks (SCA). We report Whisper, a novel transient execution timing (TET) side channel, which is based on the execution time difference of transient execution under different conditions. We develop TET version of SCAs including Meltdown, Zombieload, and Spectre-RSB that use Whisper as covert channel to leak information. We further propose TET-KASLR to break the kernel address space layout randomization (KASLR) mechanism under the protection of KPTI and FLARE. These attacks are simple to implement and can bypass the existing mitigation methods because the TET side channel relies on execution time that can be conveniently obtained by architectural level timing analysis. We demonstrate the correctness and effectiveness of these attacks on various x86-64 CPUs. The root cause of Whisper is analyzed with our toolset built on performance monitor unit (PMU) and potential defense against Whisper is also discussed.

## 中文摘要

瞬时执行的漏洞已被用于众多侧信道攻击（SCA）之中。我们报告了 Whisper，一种新型的瞬时执行计时（transient execution timing，TET）侧信道，它基于不同条件下瞬时执行所需执行时间的差异。我们开发了 TET 版本的多种 SCA，包括 Meltdown、Zombieload 和 Spectre-RSB，它们利用 Whisper 作为隐蔽信道来泄露信息。我们进一步提出了 TET-KASLR，用于在 KPTI 与 FLARE 的保护下破解内核地址空间布局随机化（KASLR）机制。这些攻击实现简单，并且能够绕过现有的缓解方法，因为 TET 侧信道依赖于执行时间，而该时间可以通过架构级时序分析便捷地获取。我们在多种 x86-64 CPU 上验证了这些攻击的正确性与有效性。我们借助基于性能监控单元（PMU）构建的工具集分析了 Whisper 的根因，并讨论了针对 Whisper 的潜在防御措施。

## 英文关键词

transient execution timing side channel ; covert channel ; KASLR ; KPTI ; performance monitor unit (PMU)

## 中文关键词

瞬时执行计时侧信道；隐蔽信道；KASLR；KPTI；性能监控单元（PMU）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
