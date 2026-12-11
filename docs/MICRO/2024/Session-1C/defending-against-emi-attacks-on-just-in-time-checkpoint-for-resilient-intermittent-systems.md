---
title: "Defending Against EMI Attacks on Just-In-Time Checkpoint for Resilient Intermittent Systems"
description: "MICRO 2024 · Session 1C · 面向低功耗间歇系统的即时检查点 EMI 攻击防御"
tags:
  - "MICRO2024"
  - "Intermittent Computing"
  - "Checkpointing"
  - "EMI Attack"
---

# Defending Against EMI Attacks on Just-In-Time Checkpoint for Resilient Intermittent Systems

**中文标题：** 面向低功耗间歇系统的即时检查点 EMI 攻击防御

**所属 Session：** [Session 1C](index.md) · [MICRO 2024](../index.md)

**作者：** Jaeseok Choi, Hyunwoo Joe, Changhee Jung, Jongouk Choi

**来源：** MICRO 2024，pp. 121–135；[DOI](https://doi.org/10.1109/MICRO61859.2024.00019)

## 英文摘要

Energy harvesting systems have emerged as an alternative to battery-powered IoT devices. The systems utilize a just-in-time checkpoint protocol that stores volatile states when a power outage occurs, ensuring crash consistency. However, this paper uncovers a new security vulnerability in the checkpoint protocol, revealing its susceptibility to electromagnetic interference (EMI). If exploited, adversaries could cause denial of service or data corruption in victim devices. To defeat EMI attacks, this paper introduces GECKO, a compiler-directed countermeasure that operates on commodity platforms used in energy harvesting systems without requiring hardware support. Our experiments on real boards demonstrate that GECKO defeats the EMI attack with a trivial performance overhead by 6% on average.

## 中文摘要

能量收集系统已成为电池供电物联网设备的一种替代方案。此类系统采用即时（just-in-time）检查点协议，在掉电发生时保存易失状态，以保证崩溃一致性。然而，本文揭示了该检查点协议中一处新的安全漏洞，表明其容易受到电磁干扰（EMI）影响。若被利用，攻击者可在受害设备上造成拒绝服务或数据损坏。为抵御 EMI 攻击，本文提出 GECKO：一种由编译器引导的防御对策，可在能量收集系统所用的商用平台上运行，且无需硬件支持。我们在真实开发板上的实验表明，GECKO 能够挫败 EMI 攻击，且平均仅带来 6% 的微小性能开销。

## 英文关键词

intermittent computing; just-in-time checkpointing; electromagnetic interference; security vulnerability; compiler-directed countermeasure

## 中文关键词

间歇计算；即时检查点；电磁干扰；安全漏洞；编译器引导的防御对策

[返回 Session 1C](index.md) · [MICRO 2024 主页](../index.md)
