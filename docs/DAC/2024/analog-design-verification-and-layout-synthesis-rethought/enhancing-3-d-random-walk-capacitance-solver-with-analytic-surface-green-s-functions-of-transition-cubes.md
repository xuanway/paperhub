---
title: "Enhancing 3-D Random Walk Capacitance Solver with Analytic Surface Green’s Functions of Transition Cubes"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · 利用过渡立方体的解析表面格林函数增强三维随机游走电容求解器"
tags:
  - "DAC2024"
  - "Floating Random Walk"
  - "Capacitance Extraction"
  - "Surface Green's Function"
---

# Enhancing 3-D Random Walk Capacitance Solver with Analytic Surface Green’s Functions of Transition Cubes

**中文标题：** 利用过渡立方体的解析表面格林函数增强三维随机游走电容求解器

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** Jiechen Huang, Wenjian Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a149；[DOI](https://doi.org/10.1145/3649329.3658263)

## 英文摘要

The complicated dielectric profile under advanced process technologies challenges the accuracy of floating random walk (FRW) based capacitance extraction, as the latter pre-computes the surface Green's functions for a finite set of multi-dielectric transition cubes and makes approximations of transition cubes during the FRW process. In this work, we derive analytic surface Green's functions for transition cubes with arbitrary stratified dielectrics and propose a fast algorithm named AGF to compute them. A capacitance solver named FRW-AGF is then proposed to incorporate AGF into the FRW process to accurately model realistic transition cubes. Experimental results show that the proposed AGF is over 100× faster than the state-of-the-art, and FRW-AGF largely improves the accuracy of RWCap4 [3, 16] (making all errors to golden values below 5%) without degrading computational speed and parallel scalability.

## 中文摘要

先进工艺下复杂的介质分布剖面挑战了基于浮动随机游走（floating random walk，FRW）的电容提取的精度，因为后者需为有限的一组多介质过渡立方体预先计算表面格林函数，并在 FRW 过程中对过渡立方体做出近似。在本工作中，我们推导了具有任意分层介质的过渡立方体的解析表面格林函数，并提出一种名为 AGF 的快速算法来计算这些函数。随后提出一个名为 FRW-AGF 的电容求解器，将 AGF 融入 FRW 过程，以精确建模真实的过渡立方体。实验结果表明，所提出的 AGF 比最先进方法快 100× 以上，并且 FRW-AGF 在不降低计算速度与并行可扩展性的前提下，大幅提升了 RWCap4 [3, 16] 的精度（使相对黄金值的全部误差低于 5%）。

## 英文关键词

Floating Random Walk ; Capacitance Extraction ; Surface Green's Function ; Stratified Dielectrics ; Transition Cubes

## 中文关键词

浮动随机游走；电容提取；表面格林函数；分层介质；过渡立方体

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
