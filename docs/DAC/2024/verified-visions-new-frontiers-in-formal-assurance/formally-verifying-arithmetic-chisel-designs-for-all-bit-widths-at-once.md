---
title: "Formally Verifying Arithmetic Chisel Designs for All Bit Widths at Once"
description: "DAC 2024 · Verified Visions: New Frontiers in Formal Assurance · 一次性形式化验证适用于所有位宽的算术 Chisel 设计"
tags:
  - "DAC2024"
  - "Chisel"
  - "Multipliers and dividers"
  - "Scala"
---

# Formally Verifying Arithmetic Chisel Designs for All Bit Widths at Once

**中文标题：** 一次性形式化验证适用于所有位宽的算术 Chisel 设计

**所属 Session：** [Verified Visions: New Frontiers in Formal Assurance](index.md) · [DAC 2024](../index.md)

**作者：** Weizhi Feng, Yicheng Liu, Jiaxiang Liu, David Jansen, Lijun Zhang, Zhilin Wu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a213；[DOI](https://doi.org/10.1145/3649329.3657311)

## 英文摘要

Chisel is an open-source hardware description language embedded in Scala to facilitate parameterized and reusable digital circuit design. Chisel is becoming increasingly popular and has been used to design RISC-V CPUs, e.g. RocketChip and XiangShan. While Chisel features high-level hardware designs, its verification is still low-level: Low-level (e.g. Verilog) programs are first generated from Chisel programs, then the verification tools are applied to these low-level programs. In this work, we focus on formal verification of arithmetic units. Efficient low-level formal verification of arithmetic units has always been a challenge and remains an active research area, attributed to the state explosion problem brought on by bit widths. To circumvent this problem for arithmetic Chisel designs, we propose an approach to their high-level formal verification so that their correctness is verified for all bit widths at once, instead of for each bit width separately. The key idea is to transform arithmetic Chisel designs into Scala software programs that simulate their behaviors, where the high-level features are preserved, then resort to Stainless, a deductive formal verification tool for Scala. We validate the effectiveness of this approach by formally verifying the correctness of dividers and multipliers in two representative open source RISC-V processors, namely, RocketChip and XiangShan. Compared to the existing proof-assistant-based parameterized verification approaches for arithmetic designs (e.g. Kami), the verification cost in our approach is much lower on average.

## 中文摘要

Chisel 是一种嵌入 Scala 的开源硬件描述语言，用于促进参数化且可复用的数字电路设计。Chisel 正日益流行，并已被用于设计 RISC-V CPU，例如 RocketChip 和香山（XiangShan）。尽管 Chisel 具备高层次硬件设计能力，其验证仍是低层次的：首先从 Chisel 程序生成低层次（例如 Verilog）程序，然后将验证工具应用于这些低层次程序。在本工作中，我们聚焦于算术单元的形式化验证。算术单元的高效低层次形式化验证一直是一项挑战，并且由于位宽带来的状态爆炸问题，仍是一个活跃的研究领域。为对算术 Chisel 设计规避这一问题，我们提出一种对其开展高层次形式化验证的方法，从而一次性验证其在所有位宽下的正确性，而不是对每个位宽分别验证。其核心思想是将算术 Chisel 设计转换为模拟其行为的 Scala 软件程序，在该过程中保留高层次特性，然后借助 Stainless——一个面向 Scala 的演绎形式化验证工具。我们通过形式化验证两个代表性开源 RISC-V 处理器（即 RocketChip 和香山）中除法器与乘法器的正确性，验证了该方法的有效性。与现有的基于证明助手的算术设计参数化验证方法（例如 Kami）相比，我们方法的验证成本平均而言要低得多。

## 英文关键词

Chisel ; Multipliers and dividers ; Scala ; Formal verification ; Proof refinement

## 中文关键词

Chisel；乘法器与除法器；Scala；形式化验证；证明精化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
