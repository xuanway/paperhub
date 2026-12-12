---
title: "BVAP: Energy and Memory Efficient Automata Processing for Regular Expressions with Bounded Repetitions"
description: "ASPLOS 2024 · Session 11D · BVAP：面向有界重复正则表达式的能量与内存高效自动机处理"
tags:
  - "ASPLOS2024"
  - "Action-Homogeneous Nondeterministic Bit Vector Automata"
  - "Automata Processor"
  - "Energy efficiency"
---

# BVAP: Energy and Memory Efficient Automata Processing for Regular Expressions with Bounded Repetitions

**中文标题：** BVAP：面向有界重复正则表达式的能量与内存高效自动机处理

**所属 Session：** [Session 11D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ziyuan Wen, Lingkun Kong, Alexis Le Glaunec, Konstantinos Mamouras, Kaiyuan Yang

**来源：** ASPLOS 2024 第 2 卷，pp. 151–166；[DOI](https://doi.org/10.1145/3620665.3640412)

## 英文摘要

Regular pattern matching is pervasive in applications such as text processing, malware detection, network security, and bioinformatics. Recent studies have demonstrated specialized in-memory automata processors with superior energy and memory efficiencies than existing computing platforms. Yet, they lack efficient support for the construct of bounded repetition that is widely used in regular expressions (regexes). This paper presents BVAP, a software-hardware co-designed in-memory Bit Vector Automata Processor. It is enabled by a novel theoretical model called Action-Homogeneous Nondeterministic Bit Vector Automata (AH-NBVA), its efficient hardware implementation, and a compiler that translates regexes into hardware configurations. BVAP is evaluated with a cycle-accurate simulator in a 28nm CMOS process, achieving 67-95% higher energy efficiency and 42-68% lower area, compared to state-of-the-art automata processors (CA, eAP, and CAMA), across a set of real-world benchmarks.

## 中文摘要

正则模式匹配在文本处理、恶意软件检测、网络安全与生物信息学等应用中无处不在。近期研究已证明，专用的存内自动机处理器比现有计算平台具有更优的能量与内存效率。然而，它们对正则表达式（regexes）中广泛使用的有界重复（bounded repetition）构造缺乏有效支持。本文提出 BVAP，一个软硬件协同设计的存内位向量自动机处理器。它由一种称为动作同质非确定位向量自动机（Action-Homogeneous Nondeterministic Bit Vector Automata，AH-NBVA）的新理论模型、其高效的硬件实现，以及一个将正则表达式翻译为硬件配置的编译器共同支撑。BVAP 使用 28nm CMOS 工艺下的周期精确模拟器进行评估，在一组真实基准上，与最先进的自动机处理器（CA、eAP 与 CAMA）相比，实现了高 67-95% 的能量效率和低 42-68% 的面积。

## 英文关键词

Action-Homogeneous Nondeterministic Bit Vector Automata ; Automata Processor ; Energy efficiency

## 中文关键词

动作同质非确定位向量自动机；自动机处理器；能量效率

[返回 Session 11D](index.md) · [ASPLOS 2024 主页](../index.md)