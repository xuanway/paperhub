---
title: "Revisiting Automatic Pipelining: Gate-level Forwarding and Speculation"
description: "DAC 2024 · Advanced Logic Synthesis - Improving Runtime and Quality · 重新审视自动流水化：门级前递与推测"
tags:
  - "DAC2024"
  - "automatic pipelining"
  - "gate-level forwarding"
  - "speculation"
---

# Revisiting Automatic Pipelining: Gate-level Forwarding and Speculation

**中文标题：** 重新审视自动流水化：门级前递与推测

**所属 Session：** [Advanced Logic Synthesis - Improving Runtime and Quality](index.md) · [DAC 2024](../index.md)

**作者：** Shuyao Cheng, Chongxiao Li, Zidong Du, Rui Zhang, Xing Hu, Xiaqing Li, Guanglin Xu, Yuanbo Wen, Qi Guo

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a49；[DOI](https://doi.org/10.1145/3649329.3657352)

## 英文摘要

Pipelining is a widely applied micro-architectural performance optimization and requires non-trivial designs for better execution throughput. The key to pipeline throughput optimization is to resolve data hazards caused by read-after-write (RAW) dependencies, which are traditionally tackled by forwarding and speculation to avoid pipeline stalls. However, existing approaches are conducted based on high-level dataflow analysis, with potential loss of optimization opportunities for lack of analysis of the netlist structures. We propose an efficient method to resolve RAW dependencies with low-level netlist analysis by gate-level forwarding and speculation. With a greedy search method to detect and resolve short-delay gate-level signal paths for forwarding and an approximate circuit synthesis method with formal verification for gate-level speculation, the method efficiently utilizes the gate-level information to further improve pipeline throughput. Even if the gate-level design space is vast, by assembling the logic gates in the short-delay signal paths in fewer adjacent pipeline stages, the forwarding paths and the speculator bypass invalid pipeline stages and thus conceal the latency of these paths. We conduct experiments on the widely-used ISCAS/EPFL benchmark circuits and a large-scale RISC-V CPU, and our approach can find better designs than human experts.

## 中文摘要

流水化是一种广泛应用的微架构性能优化手段，需要相当复杂的设计才能获得更好的执行吞吐率。流水线吞吐率优化的关键在于解决由写后读（RAW）依赖引起的数据冒险，传统上通过前递（forwarding）和推测（speculation）来避免流水线停顿。然而，现有方法基于高层数据流分析开展，由于缺乏对网表结构的分析，可能损失优化机会。我们提出了一种高效的方法，通过门级前递与推测，借助底层网表分析来解决 RAW 依赖。该方法采用贪心搜索来检测并解决用于前递的短延迟门级信号路径，并采用带形式验证的近似电路综合方法实现门级推测，从而高效利用门级信息进一步提升流水线吞吐率。即便门级设计空间极为庞大，通过将短延迟信号路径中的逻辑门装配到更少的相邻流水级中，前递路径与推测器得以旁路无效的流水级，从而掩盖这些路径的延迟。我们在广泛使用的 ISCAS/EPFL 基准电路以及一个大规模 RISC-V CPU 上进行了实验，我们的方法能够找到优于人类专家的设计。

## 英文关键词

automatic pipelining ; gate-level forwarding ; speculation ; RAW dependency ; netlist analysis

## 中文关键词

自动流水化；门级前递；推测；RAW 依赖；网表分析

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
