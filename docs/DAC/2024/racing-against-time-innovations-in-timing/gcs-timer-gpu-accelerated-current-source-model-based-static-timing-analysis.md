---
title: "GCS-Timer: GPU-Accelerated Current Source Model Based Static Timing Analysis"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · GCS-Timer：基于电流源模型的 GPU 加速静态时序分析"
tags:
  - "DAC2024"
  - "current source model"
  - "static timing analysis"
  - "GPU acceleration"
---

# GCS-Timer: GPU-Accelerated Current Source Model Based Static Timing Analysis

**中文标题：** GCS-Timer：基于电流源模型的 GPU 加速静态时序分析

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Shiju Lin, Guannan Guo, Tsung-Wei Huang, Weihua Sheng, Evangeline Young, Martin Wong

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a70；[DOI](https://doi.org/10.1145/3649329.3655983)

## 英文摘要

Composite Current Source (CCS) timing model plays an important role in modern static timing analysis (STA) because it precisely captures the timing behavior of a design at advanced nodes. However, CCS is extremely time-consuming due to its accurate but complicated timing models. To overcome this challenge, we introduce GCS-Timer, a GPU-accelerated CCS-based timing analysis algorithm. Unlike existing methods that perform model order reduction to trade accuracy for speed, GCS-Timer achieves high accuracy through a fast simulation-based analysis using GPU computing. Experimental results show that GCS-Timer can complete CCS analysis with better accuracy and achieve 3.2× faster runtime compared with a 16-threaded industrial standard timer. The source code is available at https://github.com/cuhk-eda/GCS-Timer.

## 中文摘要

复合电流源（Composite Current Source，CCS）时序模型在现代静态时序分析（STA）中发挥着重要作用，因为它能精确刻画先进节点下设计的时序行为。然而，CCS 因其精确却复杂的时序模型而极其耗时。为克服这一挑战，我们引入 GCS-Timer，一种 GPU 加速的基于 CCS 的时序分析算法。与通过模型降阶以精度换速度的现有方法不同，GCS-Timer 利用 GPU 计算进行快速的基于仿真的分析，从而实现高精度。实验结果表明，GCS-Timer 能以更好的精度完成 CCS 分析，且与 16 线程的工业级标准时序器相比，运行时间快 3.2×。源代码可在 https://github.com/cuhk-eda/GCS-Timer 获取。

## 英文关键词

current source model ; static timing analysis ; GPU acceleration ; simulation-based analysis ; composite current source

## 中文关键词

电流源模型；静态时序分析；GPU 加速；基于仿真的分析；复合电流源

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
