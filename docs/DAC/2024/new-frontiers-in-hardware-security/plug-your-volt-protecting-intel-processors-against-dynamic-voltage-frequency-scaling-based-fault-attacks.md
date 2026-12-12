---
title: "Plug Your Volt: Protecting Intel Processors against Dynamic Voltage Frequency Scaling based Fault Attacks"
description: "DAC 2024 · New Frontiers in Hardware Security · Plug Your Volt：保护 Intel 处理器抵御基于动态电压频率调节的故障攻击"
tags:
  - "DAC2024"
  - "Dynamic Voltage Frequency Scaling (DVFS)"
  - "Plundervolt"
  - "V0ltpwn"
---

# Plug Your Volt: Protecting Intel Processors against Dynamic Voltage Frequency Scaling based Fault Attacks

**中文标题：** Plug Your Volt：保护 Intel 处理器抵御基于动态电压频率调节的故障攻击

**所属 Session：** [New Frontiers in Hardware Security](index.md) · [DAC 2024](../index.md)

**作者：** Nimish Mishra, Rahul Mool, Anirban Chakraborty, Debdeep Mukhopadhyay

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a282；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Existing countermeasures to DVFS based fault attacks are overly restrictive because (1) they prevent benign, non-SGX processes from utilizing DVFS, and (2) rely upon a less practical threat model than that of Intel SGX. Consequently, this work proposes a new countermeasure principle to defend against DVFS based fault attacks on modern Intel systems. First, we establish that the fundamental cause of DVFS fault attacks is the ability to independently control the frequency and voltage of a processor. Using this observation, we construct a partition of frequency-voltage tuples into unsafe-safe states based on whether a tuple causes timing violations according to switching circuit theoretic principles. Our countermeasure completely prevents DVFS faults on three Intel generation CPUs: Sky Lake, Kaby Lake R, and Comet Lake. Further, it can also be deployed both as microcode or as model-specific registers at the hardware level, unlike previous countermeasures. Our countermeasure incurs a slowdown of only 0.28% on overall system performance when benchmarked against SPEC2017.

## 中文摘要

针对基于 DVFS 的故障攻击的现有对策过于严苛，因为（1）它们阻止良性、非 SGX 进程利用 DVFS；（2）所依赖的威胁模型不如 Intel SGX 的威胁模型实际。因此，本工作提出一种新的对策原理，用于在现代 Intel 系统上防御基于 DVFS 的故障攻击。首先，我们确立 DVFS 故障攻击的根本原因是能够独立控制处理器的频率和电压。利用这一观察，我们根据某个元组是否会依据开关电路理论原理导致时序违规，将频率-电压元组划分为不安全状态与安全状态。我们的对策在三种 Intel 世代 CPU 上完全防止了 DVFS 故障：Sky Lake、Kaby Lake R 和 Comet Lake。此外，与以往对策不同，它既可作为微码部署，也可作为模型特定寄存器在硬件层面部署。在针对 SPEC2017 进行基准测试时，我们的对策仅使整体系统性能降低 0.28%。

## 英文关键词

Dynamic Voltage Frequency Scaling (DVFS) ; Plundervolt ; V0ltpwn ; frequency-voltage tuples ; fault attacks

## 中文关键词

动态电压频率调节（DVFS）；Plundervolt；V0ltpwn；频率-电压元组；故障攻击

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
