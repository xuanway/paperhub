---
title: "Finding Bugs in RTL Descriptions: High-Level Synthesis to the Rescue"
description: "DAC 2024 · HLS & Emerging Techniques for Synthesis · 在 RTL 描述中查找缺陷：高层次综合来相助"
tags:
  - "DAC2024"
  - "RTL faults"
  - "High-Level Synthesis"
  - "Design Space Exploration"
---

# Finding Bugs in RTL Descriptions: High-Level Synthesis to the Rescue

**中文标题：** 在 RTL 描述中查找缺陷：高层次综合来相助

**所属 Session：** [HLS & Emerging Techniques for Synthesis](index.md) · [DAC 2024](../index.md)

**作者：** Baharealsadat Parchamdar, Benjamin Carrion Schaefer

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a77；[DOI](https://doi.org/10.1145/3649329.3658258)

## 英文摘要

Most Register Transfer Level (RTL) designs originate from behavioral descriptions specified in C or C++ often written by Software (SW) designers. Hardware (HW) designers then manually describe an efficient hardware implementation of that application using a Hardware Description Language (HDL) like Verilog or VHDL. Although it has been shown that High-Level Synthesis (HLS) provides a direct path to synthesizing these behavioral descriptions into RTL, the quality of the generated RTL is often still unacceptable, hence, requiring to manually design the HW. This is nevertheless time consuming and error prone. In particular, finding bugs introduced in the manual design is very tedious as HW designers rely on long simulations that generate large waveforms that have to be thoroughly scrutinized. To address this, in this work we present an automated method to accurately point to where in an RTL description a bug is located by using HLS. In particular we leverage the ability of HLS to generate a variety of different micro-architectures to automatically find a design architecturally 'similar' to the manually optimized one in order to help locate the bugs. This also involves automatically updating the HLS technology library in order to match the delay from floating-point functional units (FUs) such that these match the equivalent integer functional units used in the manually optimized RTL design as one of the main optimization that can lead to numerical stability issues in the manual translation is floating-point to fixed-point data translation.

## 中文摘要

大多数寄存器传输级（RTL）设计源自通常由软件（SW）设计者用 C 或 C++ 编写的行为级描述。随后，硬件（HW）设计者使用诸如 Verilog 或 VHDL 之类的硬件描述语言（HDL）手工描述该应用的高效硬件实现。尽管已有研究表明高层次综合（HLS）提供了将这些行为级描述综合为 RTL 的直接途径，但所生成 RTL 的质量往往仍不可接受，因此需要手工设计硬件。然而这一过程既耗时又易于出错。特别是，查找手工设计中引入的缺陷非常繁琐，因为硬件设计者依赖长时间的仿真，而这些仿真会生成庞大的波形，必须逐一仔细审查。为应对这一问题，本文提出一种自动化方法，利用 HLS 精确指出 RTL 描述中缺陷所在的位置。具体而言，我们借助 HLS 生成多种不同微架构的能力，自动找到一个在架构上“类似于”手工优化设计的设计，从而帮助定位缺陷。这还涉及自动更新 HLS 工艺库，以匹配浮点功能单元（FU）的延迟，使其与手工优化 RTL 设计中所用的等效整数功能单元相匹配，因为手工转换中可能导致数值稳定性问题的主要优化之一正是浮点到定点数据的转换。

## 英文关键词

RTL faults ; High-Level Synthesis ; Design Space Exploration ; Similarity estimation ; Micro-architecture Generation

## 中文关键词

RTL 缺陷；高层次综合；设计空间探索；相似性估计；微架构生成

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
