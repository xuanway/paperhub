---
title: "SUIT: Secure Undervolting with Instruction Traps"
description: "ASPLOS 2024 · Session 4C · SUIT：利用指令陷阱实现安全降压"
tags:
  - "ASPLOS2024"
  - "undervolting"
  - "DVFS"
  - "hardware-software co-design"
---

# SUIT: Secure Undervolting with Instruction Traps

**中文标题：** SUIT：利用指令陷阱实现安全降压

**所属 Session：** [Session 4C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jonas Juffinger, Stepan Kalinin, Daniel Gruss, Frank Mueller

**来源：** ASPLOS 2024 第 2 卷，pp. 1128–1145；[DOI](https://doi.org/10.1145/3620665.3640373)

## 英文摘要

Modern CPUs dynamically scale voltage and frequency for efficiency. However, too low voltages can result in security-critical errors. Hence, vendors use a generous safety margin to avoid errors at the cost of higher energy overheads. In this work, we present SUIT, a novel hardware-software co-design to reduce the safety margin substantially without compromising reliability or security. We observe that not all instructions are equally affected by undervolting faults and that most faultable instructions are infrequent in practice. Hence, SUIT addresses infrequent faultable instructions via two separate DVFS curves, a conservative and an efficient one. For frequent faultable instructions, SUIT statically relaxes the critical path in hardware. Consequently, the instruction is not faultable anymore on the efficient DVFS curve at the cost of performance overheads for this specific instruction. For infrequent faultable instructions, SUIT introduces a trap mechanism preventing execution on the efficient curve. With this trap mechanism, SUIT temporarily switches to the conservative DVFS curve and switches back if no faultable instruction was executed within a certain time frame. We evaluate all building blocks of SUIT, using both measurements on real hardware and simulations, showing a performance overhead of 3.79 %, and a CPU efficiency gain of 20.8 % on average on SPEC CPU2017.

## 中文摘要

现代 CPU 为提升效率而动态调节电压与频率。然而，电压过低会导致安全攸关的错误。因此，厂商采用宽松的安全裕量以避免错误，代价是更高的能耗开销。在本工作中，我们提出 SUIT，一种新颖的软硬件协同设计，可在不损害可靠性或安全性的前提下大幅缩减安全裕量。我们观察到，并非所有指令都同等程度地受降压故障影响，且大多数可发生故障的指令在实践中并不频繁。因此，SUIT 通过两条独立的 DVFS 曲线——一条保守曲线和一条高效曲线——来应对不频繁出现的可故障指令。对于频繁出现的可故障指令，SUIT 在硬件上静态放宽其关键路径。因此，该指令在高效 DVFS 曲线上不再可故障，代价是该特定指令的性能开销。对于不频繁出现的可故障指令，SUIT 引入陷阱（trap）机制，防止其在高效率曲线上执行。借助该陷阱机制，SUIT 临时切换到保守 DVFS 曲线，并在一定时间范围内未执行可故障指令时切回。我们通过真实硬件测量与模拟对 SUIT 的所有构件进行评估，结果显示在 SPEC CPU2017 上性能开销为 3.79%，CPU 效率平均提升 20.8%。

## 英文关键词

undervolting ; DVFS ; hardware-software co-design ; instruction traps ; energy efficiency

## 中文关键词

降压；动态电压频率调节；软硬件协同设计；指令陷阱；能效

[返回 Session 4C](index.md) · [ASPLOS 2024 主页](../index.md)