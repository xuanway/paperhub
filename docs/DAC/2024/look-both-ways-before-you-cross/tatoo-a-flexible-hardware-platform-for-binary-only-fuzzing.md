---
title: "Tatoo: A Flexible Hardware Platform for Binary-Only Fuzzing"
description: "DAC 2024 · "Look Both Ways Before You Cross" · Tatoo：面向仅二进制模糊测试的灵活硬件平台"
tags:
  - "DAC2024"
  - "Hardware Tracing"
  - "Binary-Only Greybox Fuzzing"
  - "Tagged Architecture"
---

# Tatoo: A Flexible Hardware Platform for Binary-Only Fuzzing

**中文标题：** Tatoo：面向仅二进制模糊测试的灵活硬件平台

**所属 Session：** ["Look Both Ways Before You Cross"](index.md) · [DAC 2024](../index.md)

**作者：** Jinting Wu, Haodong Zheng, Yu Wang, Tai Yue, Fengwei Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a204；[DOI](https://doi.org/10.1145/3649329.3655946)

## 英文摘要

Hardware-based tracing, being efficient, can be a good alternative to the computationally-expensive software-based instrumentation in binary-only greybox fuzzing. However, it only records all branches within a specified address range, lacking the flexibility to re-filter them. To overcome these limitations, this paper introduces Tatoo, a hardware platform that employs tagged architectures and hardware tracing to enable users to perform instruction-level tagging, which can significantly reduce the volume of traced data and improve fuzzing efficiency. Tatoo also supports recording the dataflow information for smart mutations. Implemented on a real hardware FPGA platform, Tatoo demonstrates a mere 8.7% performance overhead.

## 中文摘要

基于硬件的追踪方式效率较高，可作为仅二进制灰盒模糊测试中计算代价高昂的软件插桩的良好替代方案。然而，它只能记录指定地址范围内的所有分支，缺乏对其重新过滤的灵活性。为克服这些局限，本文提出 Tatoo，一个采用标签化架构与硬件追踪的硬件平台，使用户能够执行指令级标记，从而显著减少被追踪数据的体量并提升模糊测试效率。Tatoo 还支持记录数据流信息以用于智能变异。Tatoo 在真实的硬件 FPGA 平台上实现，仅表现出 8.7% 的性能开销。

## 英文关键词

Hardware Tracing ; Binary-Only Greybox Fuzzing ; Tagged Architecture ; Instruction-Level Tagging ; FPGA Platform

## 中文关键词

硬件追踪；仅二进制灰盒模糊测试；标签化架构；指令级标记；FPGA 平台

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
