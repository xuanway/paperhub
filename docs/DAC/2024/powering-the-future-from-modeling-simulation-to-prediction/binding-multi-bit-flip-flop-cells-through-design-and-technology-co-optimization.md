---
title: "Binding Multi-bit Flip-flop Cells through Design and Technology Co-optimization"
description: "DAC 2024 · Powering the Future: From Modeling, Simulation to Prediction · 通过设计与工艺协同优化绑定多位触发器单元"
tags:
  - "DAC2024"
  - "multi-bit flip-flop"
  - "design and technology co-optimization"
  - "MBFF rebinding"
---

# Binding Multi-bit Flip-flop Cells through Design and Technology Co-optimization

**中文标题：** 通过设计与工艺协同优化绑定多位触发器单元

**所属 Session：** [Powering the Future: From Modeling, Simulation to Prediction](index.md) · [DAC 2024](../index.md)

**作者：** Jooyeon Jeong, Taewhan Kim

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a159；[DOI](https://doi.org/10.1145/3649329.3658264)

## 英文摘要

Though using multi-bit flip-flop (MBFF) cells provide the benefit of saving dynamic power, its big cell size with many D/Q-pins inherently entails two critical limitations, which are (1) the loss of full flexibility in optimizing the wires connecting to the D/Q-pins in MBFFs and (2) the loss of selectively resizing i.e., controlling the driving strength of internal flip-flops in MBFFs to optimize timing. In this work, we propose a comprehensive solution to resolving those limitations through design and technology co-optimization (DTCO) in physical design flow. Specifically, to address limitation 1, given an input circuit with MBFF allocation and binding, at the post-placement stage we explore diverse layouts of MBFF cells with various D/Q-pin locations and rebind MBFF instances in the circuit to the MBFF cells that are the most suitable for minimizing the wirelength connecting D/Q-pins. Meanwhile, to address limitation 2, at the post-route stage we explore MBFF cell layouts of nonrectangle, precisely, L- and T-shape to control the driving strength of internal flip-flops selectively, by which we rebind MBFF instances with negative slack to the area-minimal rectangle or non-rectangle MBFF cells to optimize timing while increasing the power overhead minimally. Through experiments with benchmark circuits, it is shown that our DTCO driven MBFF rebinding method is able to produce the circuit implementations with 1.42% less wirelength in comparison with that produced by the state-of-the-art commercial EDA tool using MBFFs.

## 中文摘要

尽管使用多位触发器（multi-bit flip-flop，MBFF）单元可带来节省动态功耗的好处，但其具有众多 D/Q 引脚的大单元尺寸本身也带来两项关键限制：（1）失去优化 MBFF 中连接 D/Q 引脚连线的完全灵活性；（2）失去选择性调整尺寸的能力，即控制 MBFF 内部各触发器的驱动强度以优化时序的能力。在本工作中，我们提出一套综合方案，通过物理设计流程中的设计与工艺协同优化（DTCO）来解决这些限制。具体而言，为应对限制 1，给定一个已完成 MBFF 分配与绑定的输入电路，我们在布局后阶段探索具有不同 D/Q 引脚位置的各种 MBFF 单元布局，并将电路中的 MBFF 实例重新绑定到最适合最小化 D/Q 引脚连接线长的 MBFF 单元上。同时，为应对限制 2，我们在布线后阶段探索非矩形、确切地说是 L 形与 T 形的 MBFF 单元布局，以选择性地控制内部触发器的驱动强度，从而将具有负裕量（negative slack）的 MBFF 实例重新绑定到面积最小的矩形或非矩形 MBFF 单元上，在优化时序的同时仅带来极小的功耗开销。通过与基准电路的实验表明，相较于最先进商用 EDA 工具使用 MBFF 生成的电路实现，我们的 DTCO 驱动 MBFF 重绑定方法所生成的电路实现的线长减少了 1.42%。

## 英文关键词

multi-bit flip-flop ; design and technology co-optimization ; MBFF rebinding ; wirelength minimization ; timing optimization

## 中文关键词

多位触发器；设计与工艺协同优化；MBFF 重绑定；线长最小化；时序优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
