---
title: "gem5-MARVEL: Microarchitecture-Level Resilience Analysis of Heterogeneous SoC Architectures"
description: "HPCA 2024 · Microarchitecture"
tags:
  - "HPCA2024"
  - "Microarchitecture"
---

# gem5-MARVEL: Microarchitecture-Level Resilience Analysis of Heterogeneous SoC Architectures

**作者：** Odysseas Chatzopoulos, George Papadimitriou, Vasileios Karakostas, Dimitris Gizopoulos（National and Kapodistrian University of Athens）

**会议：** HPCA 2024，pp. 543–559；[DOI](https://doi.org/10.1109/HPCA57654.2024.00047)

---

## 中文标题

gem5-MARVEL：异构 SoC 架构的微架构级可靠性分析

## 英文摘要

In this paper, we present gem5-MARVEL, the first consolidated microarchitecture-level fault injection infrastructure for heterogeneous System-on-Chip architectures comprising CPUs of all major Instruction Set Architectures (ISAs) and different types of domain-specific accelerators. The proposed framework is based on a modular design that facilitates flexible fault injection scenarios that correspond to different fault models and system configurations. gem5-MARVEL includes a set of libraries for the automation of fault injection and the analysis of the effects of hardware faults at full system execution. We evaluate the proposed framework on several 64-bit CPU ISAs: x86, Arm, and RISC-V, as well as on different designs of domain-specific accelerators. The case studies we present unveil important insights and demonstrate the effectiveness of the proposed infrastructure in the analysis of the impact of faults on different types of heterogeneous computing systems. gem5-MARVEL facilitates broad design space exploration for entire heterogeneous computing systems at the microarchitecture level, where resilience under realistic fault scenarios can be simultaneously analyzed with performance (the typical use of microarchitectural simulators).

## 中文摘要

本文提出 gem5-MARVEL——首个面向异构片上系统（SoC）架构的统一微架构级故障注入基础设施，覆盖所有主流指令集架构（ISA）的 CPU 以及不同类型的领域专用加速器。该框架采用模块化设计，便于灵活构造对应不同故障模型与系统配置的故障注入场景。gem5-MARVEL 包含一组库，用于自动化故障注入以及在完整系统执行过程中分析硬件故障的影响。我们在若干 64 位 CPU 指令集（x86、Arm 与 RISC-V）以及不同设计的领域专用加速器上评估了该框架。文中展示的案例研究揭示了重要洞见，并证明了该基础设施在分析故障对不同类型的异构计算系统之影响方面的有效性。gem5-MARVEL 便于在微架构层面对整个异构计算系统开展广泛的设计空间探索，使真实故障场景下的可靠性可与性能同时进行分析（这正是微架构模拟器的典型用途）。

## 英文关键词

Reliability; CPUs; accelerators; heterogeneous architectures; transient faults; permanent faults; silent data corruptions; microarchitecture-level fault injection

## 中文关键词

可靠性；CPU；加速器；异构架构；瞬态故障；永久故障；静默数据损坏；微架构级故障注入

[返回 Session 5A](index.md) · [HPCA 2024 主页](../index.md)
