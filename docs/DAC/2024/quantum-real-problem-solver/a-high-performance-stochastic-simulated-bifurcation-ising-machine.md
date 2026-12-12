---
title: "A High-Performance Stochastic Simulated Bifurcation Ising Machine"
description: "DAC 2024 · Quantum Real Problem Solver · 一种高性能随机模拟分岔伊辛机"
tags:
  - "DAC2024"
  - "Ising machine"
  - "simulated bifurcation"
  - "stochastic computing"
---

# A High-Performance Stochastic Simulated Bifurcation Ising Machine

**中文标题：** 一种高性能随机模拟分岔伊辛机

**所属 Session：** [Quantum Real Problem Solver](index.md) · [DAC 2024](../index.md)

**作者：** Tingting Zhang, Hongqiao Zhang, Zhengkun Yu, Siting Liu, Jie Han

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a136；[DOI](https://doi.org/10.1145/3649329.3655927)

## 英文摘要

Ising model-based computers, or Ising machines, have recently emerged as high-performance solvers for combinatorial optimization problems (COPs). A simulated bifurcation (SB) Ising machine searches for the solution by solving pairs of differential equations related to the oscillator positions and momenta. It benefits from massive parallelism but suffers from high energy. As an unconventional computing paradigm, dynamic stochastic computing implements accumulation-based operations efficiently. By exploiting the advantages in algorithm and hardware codesign, this article proposes a high-performance stochastic SB machine (SSBM) with efficient hardware. To this end, we develop a stochastic SB (sSB) algorithm such that the multiply-and-accumulate (MAC) operation is converted to multiplexing and addition while the numerical integration is implemented by using signed stochastic integrators (SSIs). Specifically, the sSB stochastically ternarizes position values used for the MAC operation. Two types of SB cells are constructed. A stochastic computing SB cell contains two SSIs with a high area efficiency, while a binary-stochastic computing SB cell contains one binary integrator and one SSI with a reduced delay. Based on sSB, an SSBM is then built by using the proposed SB cells as the basic building block. The designs and syntheses of two SSBMs with 2000 fully connected spins require at least 10.62% smaller area than the state-of-the-art designs. It shows the potential of stochastic computing for SB to efficiently solve COPs.

## 中文摘要

基于伊辛模型的计算机，即伊辛机，近来已成为组合优化问题（combinatorial optimization problem，COP）的高性能求解器。模拟分岔（simulated bifurcation，SB）伊辛机通过求解与振子位置和动量相关的成对微分方程来搜索解。它受益于大规模并行性，但能耗较高。作为一种非常规计算范式，动态随机计算可高效实现基于累加的操作。通过利用算法与硬件协同设计的优势，本文提出一种具有高效硬件的高性能随机 SB 机（stochastic SB machine，SSBM）。为此，我们开发了一种随机 SB（sSB）算法，使乘累加（multiply-and-accumulate，MAC）操作被转换为多路选择与加法，而数值积分则通过有符号随机积分器（signed stochastic integrator，SSI）实现。具体而言，sSB 对用于 MAC 操作的位置值进行随机三值化。我们构建了两类 SB 单元：随机计算 SB 单元包含两个具有高面积效率的 SSI；二值随机计算 SB 单元包含一个二值积分器与一个 SSI，延迟更低。基于 sSB，随后以所提出的 SB 单元作为基本构建块搭建 SSBM。两款具有 2000 个全连接自旋的 SSBM 的设计与综合所需面积比最先进设计至少小 10.62%。这表明随机计算用于 SB 以高效求解 COP 的潜力。

## 英文关键词

Ising machine ; simulated bifurcation ; stochastic computing ; combinatorial optimization ; stochastic integrator

## 中文关键词

伊辛机；模拟分岔；随机计算；组合优化；随机积分器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
