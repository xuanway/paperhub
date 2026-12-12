---
title: "Loupe: Driving the Development of OS Compatibility Layers"
description: "ASPLOS 2024 · Session 3A · Loupe：驱动操作系统兼容层的开发"
tags:
  - "ASPLOS2024"
  - "Operating Systems"
---

# Loupe: Driving the Development of OS Compatibility Layers

**中文标题：** Loupe：驱动操作系统兼容层的开发

**所属 Session：** [Session 3A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hugo Lefeuvre, Gaulthier Gain, Vlad-Andrei Bădoiu, Daniel Dinca, Vlad-Radu Schiller, Costin Raiciu, Felipe Huici, Pierre Olivier

**来源：** ASPLOS 2024 第 1 卷，pp. 249–267；[DOI](https://doi.org/10.1145/3617232.3624861)

## 英文摘要

Supporting mainstream applications is fundamental for a new OS to have impact. It is generally achieved by developing a layer of compatibility allowing applications developed for a mainstream OS like Linux to run unmodified on the new OS. Building such a layer, as we show, results in large engineering inefficiencies due to the lack of efficient methods to precisely measure the OS features required by a set of applications. We propose Loupe, a novel method based on dynamic analysis that determines the OS features that need to be implemented in a prototype OS to bring support for a target set of applications and workloads. Loupe guides and boosts OS developers as they build compatibility layers, prioritizing which features to implement in order to quickly support many applications as early as possible. We apply our methodology to 100+ applications and several OSes currently under development, demonstrating high engineering effort savings vs. existing approaches: for example, for the 62 applications supported by the OSv kernel, we show that using Loupe, would have required implementing only 37 system calls vs. 92 for the non-systematic process followed by OSv developers. We study our measurements and extract novel key insights. Overall, we show that the burden of building compatibility layers is significantly less than what previous works suggest: in some cases, only as few as 20% of system calls reported by static analysis, and 50% of those reported by naive dynamic analysis need an implementation for an application to successfully run standard benchmarks.

## 中文摘要

支持主流应用是一个新操作系统产生影响的基础。这通常通过开发一层兼容层来实现，使得为主流操作系统（如 Linux）开发的应用能够不加修改地运行在新 OS 上。然而正如我们所展示的，构建这样一层兼容层会导致严重的工程低效，原因在于缺乏精确度量一组应用所需 OS 特性的高效方法。我们提出 Loupe，一种基于动态分析的新方法，用于确定在一个原型 OS 中需要实现哪些 OS 特性，以便为目标应用与负载集合提供支持。Loupe 在 OS 开发者构建兼容层时提供指导与助力，通过优先排序应实现哪些特性，从而尽早地快速支持大量应用。我们将该方法应用于 100 多个应用以及若干正在开发中的 OS，展示了相较现有方法可观的工程投入节省：例如，对于 OSv 内核所支持的 62 个应用，我们表明使用 Loupe 只需实现 37 个系统调用，而 OSv 开发者所遵循的非系统化流程则需要 92 个。我们研究了我们的测量结果并提取了新的关键洞见。总体而言，我们表明构建兼容层的负担显著低于此前工作的估计：在某些情况下，只需实现静态分析所报告系统调用的 20%，以及朴素动态分析所报告系统调用的 50%，应用即可成功运行标准基准测试。

## 英文关键词

Operating Systems

## 中文关键词

操作系统

[返回 Session 3A](index.md) · [ASPLOS 2024 主页](../index.md)