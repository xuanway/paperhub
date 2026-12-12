---
title: "A Journey of a 1,000 Kernels Begins with a Single Step: A Retrospective of Deep Learning on GPUs"
description: "ASPLOS 2024 · Session 1C · 千里之行，始于足下：GPU 上深度学习的回顾性研究"
tags:
  - "ASPLOS2024"
  - "deep learning"
  - "GPU"
  - "MLPerf"
---

# A Journey of a 1,000 Kernels Begins with a Single Step: A Retrospective of Deep Learning on GPUs

**中文标题：** 千里之行，始于足下：GPU 上深度学习的回顾性研究

**所属 Session：** [Session 1C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Michael Davies, Ian McDougall, Selvaraj Anandaraj, Deep Machchhar, Rithik Jain, Karthikeyan Sankaralingam

**来源：** ASPLOS 2024 第 2 卷，pp. 20–36；[DOI](https://doi.org/10.1145/3620665.3640367)

## 英文摘要

We are in age of AI, with rapidly changing algorithms and a somewhat synergistic change in hardware. MLPerf is a recent benchmark suite that serves as a way to compare and evaluate hardware. However it has several drawbacks – it is dominated by CNNs and does a poor job of capturing the diversity of AI use cases, and only represents a sliver of production AI use cases. This paper performs a longitudinal study of state-of-art AI applications spanning vision, physical simulation, vision synthesis, language and speech processing, and tabular data processing, across three generations of hardware to understand how the AI revolution has panned out. We call this collection of applications and execution scaffolding the CaSiO suite. The paper reports on data gathered at the framework level, device API level, and hardware and microarchitecture level. The paper provides insights on the hardware-software revolution with pointers to future trends.

## 中文摘要

我们正处于 AI 时代，算法快速演变，硬件也发生了某种协同性的变化。MLPerf 是近期出现的一个基准测试套件，用作比较和评估硬件的手段。然而它具有若干缺点——它由 CNN 主导，无法很好地刻画 AI 用例的多样性，并且只代表了生产 AI 用例的一小部分。本文对跨越视觉、物理仿真、视觉合成、语言与语音处理以及表格数据处理的先进 AI 应用进行纵向研究，覆盖三代硬件，以理解 AI 革命进展如何。我们将这一应用与执行支撑的集合称为 CaSiO 套件。本文报告了在框架层、设备 API 层以及硬件与微架构层收集到的数据。本文提供了关于软硬件革命的洞见，并指出了未来趋势。

## 英文关键词

deep learning ; GPU ; MLPerf ; CaSiO suite ; microarchitecture

## 中文关键词

深度学习；GPU；MLPerf；CaSiO 套件；微架构

[返回 Session 1C](index.md) · [ASPLOS 2024 主页](../index.md)