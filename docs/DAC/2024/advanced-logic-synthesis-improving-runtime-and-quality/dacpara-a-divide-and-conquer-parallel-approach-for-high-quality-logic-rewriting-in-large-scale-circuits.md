---
title: "DACPara: A Divide-and-Conquer Parallel Approach for High-Quality Logic Rewriting in Large-Scale Circuits"
description: "DAC 2024 · Advanced Logic Synthesis - Improving Runtime and Quality · DACPara：面向大规模电路高质量逻辑重写的分治并行方法"
tags:
  - "DAC2024"
  - "Logic synthesis"
  - "logic rewriting"
  - "AIG rewriting"
---

# DACPara: A Divide-and-Conquer Parallel Approach for High-Quality Logic Rewriting in Large-Scale Circuits

**中文标题：** DACPara：面向大规模电路高质量逻辑重写的分治并行方法

**所属 Session：** [Advanced Logic Synthesis - Improving Runtime and Quality](index.md) · [DAC 2024](../index.md)

**作者：** Nanjiang Qu, Cong Tian, Zhenhua Duan

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a127；[DOI](https://doi.org/10.1145/3649329.3655678)

## 英文摘要

Logic rewriting is a critical and time-consuming task in logic synthesis, which determines the area and delay of the synthesized circuit. However, existing parallel solutions for this task suffer from limitations in terms of runtime or quality in large-scale complex circuits. In this paper, we propose a divide-and-conquer parallel approach namely DACPara for high-quality logic rewriting in large-scale circuits. Specifically, after nodes in AIG are divided in each level, dynamic global information is considered to divide and conquer rewriting into three stages for parallel processing. Experiments show that DACPara using 40 CPU physical cores can be 34.36x and 1.96x faster than logic rewriting in ABC and the state-of-theart CPU parallel method on large benchmarks, respectively, with extremely comparable quality of result. Also, for large-scale complex benchmarks, compared with state-of-the-art GPU accelerated method ours can achieve 1.1% quality improvement.

## 中文摘要

逻辑重写是逻辑综合中一项关键且耗时的任务，它决定了综合后电路的面积和延迟。然而，针对该任务的现有并行方案在大规模复杂电路上存在运行时间或质量方面的局限。本文提出了一种分治并行方法，名为 DACPara，用于大规模电路中的高质量逻辑重写。具体而言，在 AIG 中的节点于每一层被划分之后，我们引入动态全局信息，将重写划分为三个阶段进行并行处理。实验表明，在大型基准电路上，使用 40 个 CPU 物理核的 DACPara 相比 ABC 中的逻辑重写以及最先进的 CPU 并行方法分别快 34.36 倍和 1.96 倍，且结果质量极具可比性。此外，对于大规模复杂基准电路，与最先进的 GPU 加速方法相比，我们的方法可实现 1.1% 的质量提升。

## 英文关键词

Logic synthesis ; logic rewriting ; AIG rewriting ; parallel computing ; large-scale circuits

## 中文关键词

逻辑综合；逻辑重写；AIG 重写；并行计算；大规模电路

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
