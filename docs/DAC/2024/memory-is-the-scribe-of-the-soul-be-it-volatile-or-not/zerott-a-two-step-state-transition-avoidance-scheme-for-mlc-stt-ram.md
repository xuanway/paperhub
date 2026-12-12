---
title: "zeroTT: A Two-Step State Transition Avoidance Scheme for MLC STT-RAM"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · zeroTT：面向 MLC STT-RAM 的两步状态转换规避方案"
tags:
  - "DAC2024"
  - "MLC STT-RAM"
  - "expansion coding"
  - "two-step state transitions"
---

# zeroTT: A Two-Step State Transition Avoidance Scheme for MLC STT-RAM

**中文标题：** zeroTT：面向 MLC STT-RAM 的两步状态转换规避方案

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Dong Yin, Huizhang Luo, Jeff Zhang, Mingxing Duan, Wangdong Yang, Zhuo Tang, Kenli Li

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a210；[DOI](https://doi.org/10.1145/3649329.3658240)

## 英文摘要

Compared with conventional SRAM, Spin-Transfer Torque Random Access Memory(STT-RAM) is expected to play a crucial role in future memory technologies with the increasing demands for higher storage density and lower power consumption for modern embedded systems. Moreover, Multi-Level Cell (MLC) STT-RAM outperforms Single-Level Cell (SLC) STT-RAM since it has higher bit density. However, MLC STT-RAM suffers from write performance due to the two-step state transitions (TTs) in memory cells' soft domain. State-of-the-art approaches mitigate this issue by reducing TTs with efficient data coding. Unfortunately, none of the existing works can fully eliminate the TTs. In this work, zeroTT, an optimal (3, 4)-based expansion coding method that eliminates TTs for MLC STT-RAM. The design of ZeroTT considers space overhead and coding complexity, and our experimental results demonstrate that zeroTT can completely avoid TTs, leading to a more efficient MLC STT-RAM memory in terms of access latency, energy consumption, and device lifetime.

## 中文摘要

与传统 SRAM 相比，随着现代嵌入式系统对更高存储密度与更低功耗的需求不断增长，自旋转移矩随机存取存储器（STT-RAM）有望在未来存储技术中发挥关键作用。此外，多值单元（MLC）STT-RAM 因其更高的位密度而优于单值单元（SLC）STT-RAM。然而，由于存储单元软畴中的两步状态转换（TT），MLC STT-RAM 的写入性能较差。最先进的方法通过高效数据编码减少状态转换来缓解该问题。不幸的是，现有工作均无法完全消除状态转换。在本工作中，我们提出 zeroTT，一种基于（3, 4）的最优扩展编码方法，可消除 MLC STT-RAM 的状态转换。zeroTT 的设计兼顾空间开销与编码复杂度，实验结果表明，zeroTT 能够完全避免状态转换，从而使 MLC STT-RAM 在访问延迟、能耗与器件寿命方面更为高效。

## 英文关键词

MLC STT-RAM ; expansion coding ; two-step state transitions ; write performance ; device lifetime

## 中文关键词

MLC STT-RAM；扩展编码；两步状态转换；写入性能；器件寿命

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
