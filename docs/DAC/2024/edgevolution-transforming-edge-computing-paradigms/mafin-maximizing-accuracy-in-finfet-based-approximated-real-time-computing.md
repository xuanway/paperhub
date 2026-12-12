---
title: "MAFin: Maximizing Accuracy in FinFET based Approximated Real-Time Computing"
description: "DAC 2024 · Edgevolution: Transforming Edge Computing Paradigms · MAFin：在基于 FinFET 的近似实时计算中最大化精度"
tags:
  - "DAC2024"
  - "FinFET"
  - "Energy Efficiency"
  - "Thermal Management"
---

# MAFin: Maximizing Accuracy in FinFET based Approximated Real-Time Computing

**中文标题：** MAFin：在基于 FinFET 的近似实时计算中最大化精度

**所属 Session：** [Edgevolution: Transforming Edge Computing Paradigms](index.md) · [DAC 2024](../index.md)

**作者：** Shounak Chakraborty, Sangeet Saha, Magnus Själander, Klaus Mc, Donald-Maier

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a92；[DOI](https://doi.org/10.1145/3649329.3655985)

## 英文摘要

We propose MAFin that exploits the unique temperature effect inversion (TEI) property of a FinFET based multicore platform, where processing speed increases with temperature, in the context of approximate real-time computing. In approximate real-time computing platforms, the execution of each task can be divided into two parts: (i) the mandatory part, execution of which provides a result of acceptable quality, followed by (ii) the optional part, that can be executed partially or fully to refine the initially obtained result in order to increase the result-accuracy (QoS) without violating deadlines. With an objective to maximize the QoS for a FinFET based multicore system, MAFin, our proposed real-time scheduler first derives a task-to-core allocation, while respecting system-wide constraints and prepares a schedule. During execution, MAFin further increases the achieved QoS, while balancing the performance and temperature on-the-fly by incorporating a prudential temperature cognizant frequency management mechanism and guarantees imposed constraints. Specifically, MAFin exploits the TEI property of FinFET based processors, where processor-speed is enhanced at the increased temperature, to reduce the execution time of the individual tasks. This reduced execution-time is then traded off either to enhance QoS by executing more from the tasks' optional parts or to improve energy efficiency by turning off the core. While surpassing prior art, MAFin achieves 70% QoS, which is further enhanced by 8.3% in online, with a maximum EDP gain of up to 12%, based on benchmark based evaluation on a 4-core based system.

## 中文摘要

我们提出 MAFin，它在近似实时计算的背景下，利用了基于 FinFET 的多核平台所独有的温度效应反转（TEI）特性——该特性下处理速度随温度升高而增加。在近似实时计算平台中，每个任务的执行可分为两部分：（i）强制部分，其执行提供质量可接受的结果；随后是（ii）可选部分，可部分或全部执行以细化初始获得的结果，从而在不违反截止时间的前提下提高结果精度（QoS）。为最大化基于 FinFET 的多核系统的 QoS，我们提出的实时调度器 MAFin 首先在遵守系统级约束的前提下推导出任务到核的分配，并准备好调度方案。在执行期间，MAFin 通过引入谨慎的温度认知频率管理机制并保证各项约束，在运行时平衡性能与温度，从而进一步提升所达到的 QoS。具体而言，MAFin 利用基于 FinFET 的处理器的 TEI 特性——在温度升高时处理器速度得到增强——来缩短各个任务的执行时间。这一缩短的执行时间随后被权衡用于两种用途：通过更多地执行任务的可选部分来提升 QoS，或通过关闭核心来改善能效。在超越先前工作的同时，MAFin 在基于 4 核系统的基准评估中达到 70% 的 QoS，并在在线情况下进一步提升 8.3%，最大 EDP 收益可达 12%。

## 英文关键词

FinFET ; Energy Efficiency ; Thermal Management ; SHE ; TEI

## 中文关键词

FinFET；能效；热管理；SHE；TEI

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
