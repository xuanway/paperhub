---
title: "Execution Sequence Optimization for Processing In-Memory using Parallel Data Preparation"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · 利用并行数据准备的存内处理执行序列优化"
tags:
  - "DAC2024"
  - "Processing in-Memory"
  - "Data Preparation"
  - "Execution Sequence Optimization"
---

# Execution Sequence Optimization for Processing In-Memory using Parallel Data Preparation

**中文标题：** 利用并行数据准备的存内处理执行序列优化

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Muhammad Rashedul Haq Rashed, Sven Thijssen, Dominic Simon, Sumit Jha, Rickard Ewetz

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a33；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Processing in-memory (PIM) promises to unleash unprecedented computing capabilities for high-data-rate applications. Computation using PIM is performed by breaking down computationally expensive operations into in-memory kernels that can be efficiently executed using non-volatile memory. Logic styles such as MAGIC require that each output memory cell is prepared for evaluation before executing the functional logic operation. State-of-the-art synthesis algorithms perform the preparation immediately after memory cells have expired. Unfortunately, this results in that columns of cells are prepared greedily, instead of leveraging efficient parallel data preparation instructions. In this paper, we propose the PREP framework that maximizes the opportunities for parallel column preparation using execution sequence optimization. The key idea of the framework is to postpone data preparation instructions until there are no available prepared cells. Next, the accumulated memory cells are prepared in parallel to release the memory for functional evaluations. The framework is capable of exploring a frontier of area-performance solutions. The PREP framework is evaluated using 15 benchmarks from the SuiteSparse library. Compared with state-of-the-art synthesis tools, energy consumption and latency are respectively reduced by 27% and 25% with no additional cost in crossbar memory.

## 中文摘要

存内处理（PIM）有望为高数据速率应用释放前所未有的计算能力。使用 PIM 进行计算的方式是将计算代价高昂的操作分解为可利用非易失性存储器高效执行的存内内核。诸如 MAGIC 之类的逻辑风格要求每个输出存储单元在执行功能逻辑操作之前先完成求值准备。最先进的综合算法在存储单元到期后立即执行准备。遗憾的是，这导致存储单元列被贪婪地准备，而未能利用高效的并行数据准备指令。本文提出 PREP 框架，利用执行序列优化最大化并行列准备的机会。该框架的关键思想是将数据准备指令推迟到没有可用的已准备单元时再执行。随后，积累的存储单元被并行地准备，以释放存储器用于功能求值。该框架能够探索面积-性能解的前沿。我们使用 SuiteSparse 库中的 15 个基准对 PREP 框架进行评估。与最先进的综合工具相比，能耗与延迟分别降低 27% 与 25%，且交叉阵列存储器没有额外开销。

## 英文关键词

Processing in-Memory ; Data Preparation ; Execution Sequence Optimization ; MAGIC Logic Style ; Crossbar Memory

## 中文关键词

存内处理；数据准备；执行序列优化；MAGIC 逻辑风格；交叉阵列存储器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
