---
title: "MSMAC: Accelerating Multi-Scalar Multiplication for Zero-Knowledge Proof"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · MSMAC：面向零知识证明的多标量乘法加速"
tags:
  - "DAC2024"
  - "Multi-Scalar Multiplication (MSM)"
  - "Zero-Knowledge Proof (ZKP)"
  - "FPGA Accelerator"
---

# MSMAC: Accelerating Multi-Scalar Multiplication for Zero-Knowledge Proof

**中文标题：** MSMAC：面向零知识证明的多标量乘法加速

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Pengcheng Qiu, Guiming Wu, Tingqiang Chu, Changzheng Wei, Runzhou Luo, Ying Yan, Wei Wang, Hui Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a65；[DOI](https://doi.org/10.1145/3649329.3655672)

## 英文摘要

Multi-scalar multiplication (MSM) is the most computation-intensive part in proof generation of Zero-knowledge proof (ZKP). In this paper, we propose MSMAC, an FPGA accelerator for large-scale MSM. MSMAC adopts a specially designed Instruction Set Architecture (ISA) for MSM and optimizes pipelined Point Addition Unit (PAU) with hybrid Karatsuba multiplier. Moreover, a runtime system is proposed to split MSM tasks with the optimal sub-task size and orchestrate execution of Processing Elements (PEs). Experimental results show that MSMAC achieves up to 328× and 1.96× speedups compared to the state-of-the-art implementation on CPU (one core) and GPU, respectively, outperforming the state-of-the-art ASIC accelerator by 1.79×. On 4 FPGAs, MSMAC performs 1,261× faster than a single CPU core.

## 中文摘要

多标量乘法（MSM）是零知识证明（ZKP）证明生成过程中计算最密集的部分。本文提出 MSMAC，一种面向大规模 MSM 的 FPGA 加速器。MSMAC 采用为 MSM 专门设计的指令集架构（ISA），并使用混合 Karatsuba 乘法器优化流水线化的点加单元（PAU）。此外，还提出了一套运行时系统，以最优子任务粒度切分 MSM 任务，并编排处理单元（PE）的执行。实验结果表明，MSMAC 相较于最先进的 CPU（单核）和 GPU 实现分别实现了最高 328× 和 1.96× 的加速，并比最先进的 ASIC 加速器性能高出 1.79×。在 4 块 FPGA 上，MSMAC 的运行速度比单个 CPU 核快 1,261×。

## 英文关键词

Multi-Scalar Multiplication (MSM) ; Zero-Knowledge Proof (ZKP) ; FPGA Accelerator ; Karatsuba Multiplier ; Instruction Set Architecture (ISA)

## 中文关键词

多标量乘法（MSM）；零知识证明（ZKP）；FPGA 加速器；Karatsuba 乘法器；指令集架构（ISA）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
