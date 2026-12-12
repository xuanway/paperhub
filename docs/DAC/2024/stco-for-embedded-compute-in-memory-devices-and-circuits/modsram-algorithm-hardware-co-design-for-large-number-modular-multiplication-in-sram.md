---
title: "ModSRAM: Algorithm-Hardware Co-Design for Large Number Modular Multiplication in SRAM"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · ModSRAM：SRAM 中大数模乘的算法-硬件协同设计"
tags:
  - "DAC2024"
  - "Elliptic Curve Cryptography"
  - "Modular Multiplication"
  - "Processing-in-Memory"
---

# ModSRAM: Algorithm-Hardware Co-Design for Large Number Modular Multiplication in SRAM

**中文标题：** ModSRAM：SRAM 中大数模乘的算法-硬件协同设计

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Jonathan Ku, Junyao Zhang, Haoxuan Shan, Saichand Samudrala, Jiawen Wu, Qilin Zheng, Ziru Li, Jeyavijayan Rajendran, Yiran Chen

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a189；[DOI](https://doi.org/10.1145/3649329.3656496)

## 英文摘要

Elliptic curve cryptography (ECC) is widely used in security applications such as public key cryptography (PKC) and zero-knowledge proofs (ZKP). ECC is composed of modular arithmetic, where modular multiplication takes most of the processing time. Computational complexity and memory constraints of ECC limit the performance. Therefore, hardware acceleration on ECC is an active field of research. Processing-in-memory (PIM) is a promising approach to tackle this problem. In this work, we design ModSRAM, the first 8T SRAM PIM architecture to compute large-number modular multiplication efficiently. In addition, we propose R4CSA-LUT, a new algorithm that reduces the cycles for an interleaved algorithm and eliminates carry propagation for addition based on look-up tables (LUT). ModSRAM is co-designed with R4CSA-LUT to support modular multiplication and data reuse in memory with 52% cycle reduction compared to prior works with only 32% area overhead.

## 中文摘要

椭圆曲线密码（ECC）广泛应用于公钥密码（PKC）与零知识证明（ZKP）等安全应用中。ECC 由模运算构成，其中模乘占据了大部分处理时间。ECC 的计算复杂度与存储约束限制了其性能。因此，ECC 的硬件加速是一个活跃的研究领域。存内处理（PIM）是解决该问题的有前景的方法。在本工作中，我们设计 ModSRAM，这是首个用于高效计算大数模乘的 8T SRAM PIM 架构。此外，我们提出 R4CSA-LUT，一种新算法，可减少交错算法的周期数，并基于查找表（LUT）消除加法中的进位传播。ModSRAM 与 R4CSA-LUT 协同设计，以支持模乘与存储内数据复用，相较已有工作减少 52% 的周期数，而面积开销仅为 32%。

## 英文关键词

Elliptic Curve Cryptography ; Modular Multiplication ; Processing-in-Memory ; SRAM ; Look-up Table

## 中文关键词

椭圆曲线密码；模乘；存内处理；静态随机存储器；查找表

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
