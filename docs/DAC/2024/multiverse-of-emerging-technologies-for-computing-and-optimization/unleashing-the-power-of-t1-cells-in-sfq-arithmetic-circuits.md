---
title: "Unleashing the Power of T1-cells in SFQ Arithmetic Circuits"
description: "DAC 2024 · Multiverse of Emerging Technologies for Computing and Optimization · 释放 T1 单元在 SFQ 算术电路中的威力"
tags:
  - "DAC2024"
  - "rapid single-flux quantum"
  - "T1-cell"
  - "multiphase clocking"
---

# Unleashing the Power of T1-cells in SFQ Arithmetic Circuits

**中文标题：** 释放 T1 单元在 SFQ 算术电路中的威力

**所属 Session：** [Multiverse of Emerging Technologies for Computing and Optimization](index.md) · [DAC 2024](../index.md)

**作者：** Rassul Bairamkulov, Mingfei Yu, Giovanni De Micheli

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a240；[DOI](https://doi.org/10.1145/3649329.3658267)

## 英文摘要

Rapid single-flux quantum (RSFQ) is one of the most advanced cryogenic superconductive electronics technologies. With orders of magnitude smaller power dissipation, RSFQ is an attractive technology for cloud computing, aerospace electronics, and high-speed interfacing with quantum computing systems. Technological challenges however greatly complicate the realization of VLSI-complexity RSFQ systems. For example, gate-level pipelining in SFQ systems incurs a significant area overhead due to the need for path balancing. This issue is particularly detrimental to SFQ systems due to the limited layout density of RSFQ systems. Multiple advanced SFQ logic cells exist that can be efficiently realized using SFQ technology. For example, a T1-cell can realize the full adder function with only half the area required by the conventional realization. This cell however imposes complex constraints on input signal timing, complicating its use. Multiphase clocking, recently proposed to reduce the path balancing overhead, is an effective tool for controlling the timing of the signals within a network. By utilizing multiphase clocking, the timing of the input signals of the T1-cells can be efficiently satisfied, enabling its use within the SFQ networks. In this paper, we propose a two-stage SFQ technology mapping methodology supporting the T1-cells. During the logic synthesis stage, specific parts of the SFQ network are replaced by efficient T1-cells. During the retiming stage, phases are assigned to each logic gate within the network and DFFs are inserted to satisfy the timing constraints. Using our method, the area of the SFQ networks is reduced, on average, by 6% with up to 25% reduction in optimizing the 128-bit adder.

## 中文摘要

快速单磁通量子（RSFQ）是最先进的低温超导电子技术之一。凭借数量级更小的功耗，RSFQ 是面向云计算、航空航天电子以及与量子计算系统高速接口的一项颇具吸引力的技术。然而，技术挑战极大地复杂化了实现 VLSI 复杂度 RSFQ 系统的过程。例如，SFQ 系统中的门级流水线由于需要路径平衡而带来显著的面积开销。由于 RSFQ 系统布局密度有限，这一问题对 SFQ 系统尤为不利。存在多种先进的 SFQ 逻辑单元，能够利用 SFQ 技术高效实现。例如，T1 单元只需传统实现所需面积的一半即可实现全加器功能。然而，该单元对输入信号的时序施加了复杂的约束，使其使用变得复杂。近期为降低路径平衡开销而提出的多相时钟，是控制网络中信号时序的有效工具。通过利用多相时钟，T1 单元输入信号的时序可以被高效满足，从而使其能够在 SFQ 网络中使用。本文提出一种支持 T1 单元的两阶段 SFQ 技术映射方法。在逻辑综合阶段，SFQ 网络的特定部分被高效的 T1 单元替代。在重定时阶段，为网络中的每个逻辑门分配相位，并插入 DFF 以满足时序约束。使用我们的方法，SFQ 网络的面积平均减少 6%，在优化 128 位加法器时最高可减少 25%。

## 英文关键词

rapid single-flux quantum ; T1-cell ; multiphase clocking ; technology mapping ; path balancing

## 中文关键词

快速单磁通量子；T1 单元；多相时钟；技术映射；路径平衡

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
