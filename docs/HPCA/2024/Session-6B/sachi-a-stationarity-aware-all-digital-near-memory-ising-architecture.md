---
title: "SACHI: A Stationarity-Aware, All-Digital, Near-Memory, Ising Architecture"
description: "HPCA 2024 · Emerging Technology"
tags:
  - "HPCA2024"
  - "Emerging Technology"
---

# SACHI: A Stationarity-Aware, All-Digital, Near-Memory, Ising Architecture

**作者：** Siddhartha Raman Sundara Raman, Lizy K. John, Jaydeep P. Kulkarni（The University of Texas at Austin）

**会议：** HPCA 2024，pp. 719–731；[DOI](https://doi.org/10.1109/HPCA57654.2024.00061)

---

## 中文标题

SACHI：驻定性感知的全数字近存伊辛架构

## 英文摘要

Recently there have been efforts to solve difficult computation problems harnessing or drawing inspiration from nature. A prominent example is the use of Ising machines for solving NP-complete problems [1], [23]. Ising machines have evolved from quantum/optical annealers and oscillator-based designs [1] to the recent CMOS-based Von-Neumann [36]/in-memory designs [35]. While prior works have demonstrated the power of Ising machines to solve complex real-world problems, the state-of-the-art Ising accelerators are dedicated accelerators that are useful only for a class of problems, involve complex data converter circuits (ADCs/DACs), are unreliable compared to the rest of the CMOS SoC due to the use of process-variation sensitive/specific embedded memory technologies. In this paper, we present an all-digital Ising architecture realized using repurposing of L1 cache of a CPU. It relies on processing in-memory technology implemented in SRAM. SACHI solves the reliability problems of prior works such as BRIM, eliminates the need for ADCs/DACs, and provides Ising compute acceleration with minor hardware overhead over a CPU pipeline. The novelty of the proposed approach consists of (i) tightly coupled interfacing of the accelerator to the CPU, (ii) reuse/repurposing of existing hardware to provide acceleration, (iii) ability to achieve higher parallelism than earlier Ising designs due to reuse-aware compute, and (iv) improved performance/energy for a wide variety of large-sized high precision real-life optimization problems using novel compute/mapping strategies. In comparison to BRIM, the proposed all-digital Ising accelerator achieves (i) 36x, 160x, 286x, 300x better performance, (ii) 72x, 79x, 80x, and 75x improved energy, (iii) reuse of 4x, 32x, 200x, and 4000x is observed for asset allocation, molecular dynamics, image segmentation, and traveling salesman respectively.

## 中文摘要

近来，人们尝试借鉴或受自然启发来求解困难的计算问题，一个突出例子是用伊辛机求解 NP 完全问题。伊辛机已从量子/光学退火器与基于振荡器的设计演进到近期基于 CMOS 的冯·诺依曼设计与存内设计。尽管已有工作证明了伊辛机求解复杂真实问题的能力，但最先进的伊辛加速器是专用加速器：仅适用于某一类问题、需要复杂的数据转换电路（ADC/DAC），并且由于采用对工艺偏差敏感/特定的嵌入式存储技术，其可靠性不及 CMOS SoC 的其余部分。本文提出一种全数字伊辛架构，通过复用 CPU 的 L1 缓存实现，其基础是用 SRAM 实现的存内处理技术。SACHI 解决了 BRIM 等此前工作的可靠性问题，消除了对 ADC/DAC 的需求，并以相对 CPU 流水线极小的硬件开销提供伊辛计算加速。所提方法的新颖之处在于：（i）加速器与 CPU 紧密耦合接口；（ii）复用/改造既有硬件以提供加速；（iii）借助复用感知计算获得比早期伊辛设计更高的并行度；（iv）通过新颖的计算/映射策略，为多样的大规模高精度真实优化问题改善性能与能耗。相比 BRIM，所提全数字伊辛加速器在资产配置、分子动力学、图像分割与旅行商问题上分别取得（i）36x、160x、286x、300x 的性能提升，（ii）72x、79x、80x、75x 的能耗改善，（iii）4x、32x、200x、4000x 的复用。

## 英文关键词

Ising machine; all-digital architecture; near-memory computing; processing-in-SRAM; combinatorial optimization

## 中文关键词

伊辛机；全数字架构；近存计算；SRAM 存内处理；组合优化

[返回 Session 6B](index.md) · [HPCA 2024 主页](../index.md)
