---
title: "SARIS: Accelerating Stencil Computations on Energy-Efficient RISC-V Compute Clusters with Indirect Stream Registers"
description: "DAC 2024 · Modeling, Software, and Architecture Just Got Smarter · SARIS：利用间接流寄存器在节能 RISC-V 计算集群上加速模板计算"
tags:
  - "DAC2024"
  - "stencil codes"
  - "streams"
  - "ISA extensions"
---

# SARIS: Accelerating Stencil Computations on Energy-Efficient RISC-V Compute Clusters with Indirect Stream Registers

**中文标题：** SARIS：利用间接流寄存器在节能 RISC-V 计算集群上加速模板计算

**所属 Session：** [Modeling, Software, and Architecture Just Got Smarter](index.md) · [DAC 2024](../index.md)

**作者：** Paul Scheffler, Luca Colagrande, Luca Benini

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a251；[DOI](https://doi.org/10.1145/3649329.3658494)

## 英文摘要

Stencil codes are performance-critical in many compute-intensive applications, but suffer from significant address calculation and irregular memory access overheads. This work presents SARIS, a general and highly flexible methodology for stencil acceleration using register-mapped indirect streams. We demonstrate SARIS for various stencil codes on an eight-core RISC-V compute cluster with indirect stream registers, achieving significant speedups of 2.72x, near-ideal FPU utilizations of 81%, and energy efficiency improvements of 1.58x over an RV32G baseline on average. Scaling out to a 256-core manycore system, we estimate an average FPU utilization of 64%, an average speedup of 2.14x, and up to 15% higher fractions of peak compute than a leading GPU code generator.

## 中文摘要

模板（stencil）代码在许多计算密集型应用中属于性能关键部分，但受制于显著的地址计算开销和不规则内存访问开销。本工作提出 SARIS，一种使用寄存器映射间接流进行模板加速的通用且高度灵活的方法。我们在一个配备间接流寄存器的八核 RISC-V 计算集群上对各种模板代码演示了 SARIS，平均相对于 RV32G 基线实现了 2.72× 的显著加速、81% 的接近理想的 FPU 利用率以及 1.58× 的能效提升。扩展到 256 核众核系统时，我们估计平均 FPU 利用率为 64%、平均加速为 2.14×，并且与领先的 GPU 代码生成器相比，峰值计算占比最高高出 15%。

## 英文关键词

stencil codes ; streams ; ISA extensions ; performance optimization ; RISC-V compute clusters

## 中文关键词

模板代码；流；ISA 扩展；性能优化；RISC-V 计算集群

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
