---
title: "RISC-V Instruction Set Extensions for Multi-Precision Integer Arithmetic"
description: "DAC 2024 · Attacks and Defenses at Microarchitecture Level and Beyond · 面向多精度整数运算的 RISC-V 指令集扩展"
tags:
  - "DAC2024"
  - "Isogeny-Based Cryptography"
  - "Long-Integer Modular Arithmetic"
  - "RISC-V Instruction Set Extension"
---

# RISC-V Instruction Set Extensions for Multi-Precision Integer Arithmetic

**中文标题：** 面向多精度整数运算的 RISC-V 指令集扩展

**所属 Session：** [Attacks and Defenses at Microarchitecture Level and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Hao Cheng, Georgios Fotiadis, Johann Groszschaedl, Daniel Page, Thinh Pham, Peter Ryan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a329；[DOI](https://doi.org/10.1145/3649329.3657347)

## 英文摘要

Multi-Precision Integer (MPI) arithmetic is a performance-critical component of many public-key cryptosystems, including besides classical ones (e.g., RSA, ECC) also isogeny-based post-quantum schemes. In this paper, we analyze and compare two widely-used MPI representations, namely full-radix and reduced-radix, for the efficient implementation of modular arithmetic operations on the 64-bit RISC-V (RV64GC) architecture. We also evaluate how the execution times of both can be further improved with Instruction Set Extensions (ISEs). The ISEs we propose are able to accelerate a CSIDH-512 class group action by a factor of 1.71 compared to a standard software implementation on a 64-bit Rocket core. This speed-up comes at the cost of a hardware overhead of about 10%.

## 中文摘要

多精度整数（Multi-Precision Integer，MPI）运算是许多公钥密码系统的性能关键组成部分，除经典方案（如 RSA、ECC）之外，还包括基于同源的抗后量子方案。本文针对在 64 位 RISC-V（RV64GC）架构上高效实现模运算，分析并比较了两种广泛使用的 MPI 表示形式，即全基（full-radix）与缩减基（reduced-radix）。我们还评估了通过指令集扩展（Instruction Set Extensions，ISEs）可进一步改善两者的执行时间。相比 64 位 Rocket 核上的标准软件实现，我们所提出的 ISE 能将 CSIDH-512 类群作用（class group action）加速 1.71 倍，而这一加速的代价是约 10% 的硬件开销。

## 英文关键词

Isogeny-Based Cryptography ; Long-Integer Modular Arithmetic ; RISC-V Instruction Set Extension ; Reduced-Radix Representation ; CSIDH-512

## 中文关键词

基于同源的密码学；长整数模运算；RISC-V 指令集扩展；缩减基表示；CSIDH-512

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
