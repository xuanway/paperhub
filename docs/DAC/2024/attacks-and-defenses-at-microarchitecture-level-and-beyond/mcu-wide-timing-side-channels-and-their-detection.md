---
title: "MCU-Wide Timing Side Channels and Their Detection"
description: "DAC 2024 · Attacks and Defenses at Microarchitecture Level and Beyond · MCU 范围的时序侧信道及其检测"
tags:
  - "DAC2024"
  - "Timing Side Channels"
  - "Formal Verification"
  - "Hardware Security"
---

# MCU-Wide Timing Side Channels and Their Detection

**中文标题：** MCU 范围的时序侧信道及其检测

**所属 Session：** [Attacks and Defenses at Microarchitecture Level and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Johannes Müller, Anna Lena Duque Antón, Lucas Deutschmann, Dino Mehmedagić, Cristiano Rodrigues, Daniel Oliveira, Mohammad Rahmani Fadiheh, Keerthikumara Devarajegowda, Sandro Pinto, Dominik Stoffel, Wolfgang Kunz

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a292；[DOI](https://doi.org/10.1145/3649329.3656541)

## 英文摘要

Microarchitectural timing side channels have been thoroughly investigated as a security threat in hardware designs featuring shared buffers (e.g., caches) and/or parallelism between attacker and victim task execution. However, contradicting common intuitions, recent activities demonstrate that this threat is real even in microcontroller SoCs without such features. In this paper, we describe SoC-wide timing side channels previously neglected by security analysis and present a new formal method to close this gap. In a case study on the RISC-V Pulpissimo SoC, our method detected a vulnerability to a previously unknown attack variant that allows an attacker to obtain information about a victim's memory access behavior. After implementing a conservative fix, we were able to verify that the SoC is now secure w.r.t. the considered class of timing side channels.

## 中文摘要

在具有共享缓冲区（如缓存）以及攻击者与受害者任务并行执行的硬件设计中，微架构时序侧信道作为一种安全威胁已被深入研究。然而，与常见直觉相反，近期的活动表明，即使在没有此类特性的微控制器 SoC 中，这种威胁也是真实存在的。本文描述了此前被安全分析忽视的 SoC 范围的时序侧信道，并提出一种新的形式化方法来填补这一空白。在对 RISC-V Pulpissimo SoC 的案例研究中，我们的方法检测到一个此前未知的攻击变体所利用的漏洞，该变体使攻击者能够获取关于受害者内存访问行为的信息。在实现了一项保守的修复之后，我们能够验证该 SoC 在考虑的这一类时序侧信道方面现在是安全的。

## 英文关键词

Timing Side Channels ; Formal Verification ; Hardware Security ; Microcontroller SoC ; Memory Access Behavior

## 中文关键词

时序侧信道；形式验证；硬件安全；微控制器 SoC；内存访问行为

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
