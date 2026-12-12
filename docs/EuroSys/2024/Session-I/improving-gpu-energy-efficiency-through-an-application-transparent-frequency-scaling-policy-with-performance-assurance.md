---
title: "Improving GPU Energy Efficiency through an Application-transparent Frequency Scaling Policy with Performance Assurance"
description: "EuroSys 2024 · Session I · 通过应用透明的频率调节策略在保证性能的前提下提升 GPU 能效"
tags:
  - "EuroSys2024"
  - "Energy Efficiency"
  - "Performance Assurance"
  - "GPU"
---

# Improving GPU Energy Efficiency through an Application-transparent Frequency Scaling Policy with Performance Assurance

**中文标题：** 通过应用透明的频率调节策略在保证性能的前提下提升 GPU 能效

**所属 Session：** [Session I](index.md) · [EuroSys 2024](../index.md)

**作者：** Yijia Zhang（Peng Cheng Laboratory）；Qiang Wang（Harbin Institute of Technology (Shenzhen)）；Zhe Lin（Sun Yat-sen University）；Pengxiang Xu, Bingqiang Wang（Peng Cheng Laboratory）

**来源：** EuroSys 2024，pp. 769–785；[DOI](https://doi.org/10.1145/3627703.3629584)

## 英文摘要

Power consumption is one of the top limiting factors in high-performance computing systems and data centers, and dynamic voltage and frequency scaling (DVFS) is an important mechanism to control power. Existing works using DVFS to improve GPU energy efficiency suffer from the limitation that their policies either impact performance too much or require offline application profiling or code modification, which severely limits their applicability on large clusters. To address this issue, we propose a novel GPU DVFS policy, GEEPAFS, which improves the energy efficiency of GPUs while providing performance assurance. GEEPAFS is application-transparent as it does not require any offline profiling or code modification on user applications. To achieve this, GEEPAFS models application performance online based on our quantitative analysis of a correlation between performance and GPU memory bandwidth utilization. Based on their relationship, GEEPAFS builds a fold-line frequency performance model for applications being executed, and it applies the model to guide the setting of GPU frequency to maximize energy efficiency while ensuring the performance loss is bounded. Through experiments on NVIDIA V100 and A100 GPUs, we show that GEEPAFS is able to improve the energy efficiency by 26.7% and 20.2% on average. While achieving this improvement, the average performance loss is only 5.8%, and the worst-case performance loss is 12.5% among all 33 tested applications.

## 中文摘要

功耗是高性能计算系统与数据中心最主要的限制因素之一，而动态电压与频率调节（DVFS）是控制功耗的重要机制。现有利用 DVFS 提升 GPU 能效的工作存在局限：它们的策略要么对性能的影响过大，要么需要离线的应用剖析或代码修改，这严重限制了它们在大规模集群上的适用性。为解决这一问题，我们提出了一种新的 GPU DVFS 策略 GEEPAFS，它在提供性能保证的同时提升 GPU 的能效。GEEPAFS 是应用透明的，因为它不需要对用户应用进行任何离线剖析或代码修改。为此，GEEPAFS 基于我们对性能与 GPU 内存带宽利用率之间相关性的定量分析，在线地对应用性能进行建模。基于二者的关系，GEEPAFS 为正在执行的应用构建折线形式的频率-性能模型，并应用该模型指导 GPU 频率的设置，从而在保证性能损失有界的前提下最大化能效。在 NVIDIA V100 和 A100 GPU 上的实验表明，GEEPAFS 平均可将能效分别提升 26.7% 和 20.2%。在取得这一提升的同时，在全部 33 个被测应用中，平均性能损失仅为 5.8%，最坏情况下的性能损失为 12.5%。

## 英文关键词

Energy Efficiency; Performance Assurance; GPU; DVFS; HPC System; Data Center

## 中文关键词

能效；性能保证；GPU；DVFS；高性能计算系统；数据中心

[返回 Session I](index.md) · [EuroSys 2024 主页](../index.md)
