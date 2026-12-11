---
title: "Harpocrates: Breaking the Silence of CPU Faults through Hardware-in-the-Loop Program Generation"
description: "ISCA 2024 · Session 5A · Harpocrates：通过硬件在环程序生成打破 CPU 故障的沉默"
tags:
  - "ISCA2024"
  - "Silent data corruptions"
  - "CPU"
  - "bugs"
---

# Harpocrates: Breaking the Silence of CPU Faults through Hardware-in-the-Loop Program Generation

**中文标题：** Harpocrates：通过硬件在环程序生成打破 CPU 故障的沉默

**所属 Session：** [Session 5A](index.md) · [ISCA 2024](../index.md)

**作者：** Nikos Karystinos, Odysseas Chatzopoulos, George-Marios Fragkoulis, George Papadimitriou, Dimitris Gizopoulos, Sudhanva Gurumurthi

**来源：** ISCA 2024，pp. 516–531；[DOI](https://doi.org/10.1109/ISCA59077.2024.00045)

## 英文摘要

Several hyperscalers have recently disclosed the occurrence of Silent Data Corruptions (SDCs) in their systems fleets, sparking concerns about the severity of known and the existence of unidentified root causes of faults in CPUs. These incidents reveal that CPU chips have the potential to generate incorrect results for different tasks due to latent manufacturing defects, variability, marginalities, bugs, and aging. To tackle this problem, we present Harpocrates, an automated methodology for the generation of short, constrained-random functional test programs that maximize fault detection in target CPU structures and can be employed at different stages of system lifetime. Harpocrates stands out by adopting a hardware-modelin-the-loop approach, which iteratively refines the generated test programs using a detailed simulation-based micro-architecture engine. The engine models and grades for multiple hardware fault types that can lead to data corruptions during system operation. Harpocrates is versatile and can adapt to various program generators, ISAs, microarchitectures, and fault types. Our results on six important CPU hardware structures show that Harpocrates attains much shorter test generation times than hardware-agnostic publicly available frameworks and outperforms open-source test suites in terms of fault detection capability.

## 中文摘要

若干超大规模云厂商（hyperscaler）近期披露了其系统集群中发生的静默数据错误（Silent Data Corruption, SDC），引发了人们对 CPU 故障已知根因的严重程度以及是否存在尚未识别的根因的担忧。这些事件表明，由于潜在的制造缺陷、工艺偏差（variability）、临界性（marginalities）、程序缺陷以及老化，CPU 芯片有可能对不同的任务产生错误结果。为应对这一问题，我们提出 Harpocrates，一种用于生成短小、受约束随机（constrained-random）功能性测试程序的自动化方法学，这些程序能最大化对目标 CPU 结构的故障检测能力，并可在系统生命周期的不同阶段使用。Harpocrates 的突出之处在于采用硬件模型在环（hardware-model-in-the-loop）的方法，利用一个详细的、基于仿真的微架构引擎迭代地精化所生成的测试程序。该引擎对多种可能在系统运行期间导致数据错误的硬件故障类型进行建模与评分。Harpocrates 具有通用性，可适配各种程序生成器、ISA、微架构与故障类型。我们在六个重要的 CPU 硬件结构上的结果表明，Harpocrates 的测试生成时间远短于与硬件无关的公开可用框架，并且在故障检测能力上优于开源测试套件。

## 英文关键词

Silent data corruptions; CPU; bugs; manufacturing defects; program generation

## 中文关键词

静默数据错误；CPU；程序缺陷；制造缺陷；程序生成

[返回 Session 5A](index.md) · [ISCA 2024 主页](../index.md)
