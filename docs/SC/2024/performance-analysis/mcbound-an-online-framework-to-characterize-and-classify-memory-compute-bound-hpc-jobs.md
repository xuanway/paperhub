---
title: "MCBound: an Online Framework to Characterize and Classify Memory/Compute-bound HPC Jobs"
description: "SC 2024 · Performance Analysis · MCBound：刻画并分类内存/计算受限 HPC 作业的在线框架"
tags:
  - "SC2024"
  - "Fault-Tolerance, Reliability, Maintainability, and Adaptability"
  - "Middleware and System Software"
  - "Performance Evaluation and/or Optimization Tools"
---

# MCBound: an Online Framework to Characterize and Classify Memory/Compute-bound HPC Jobs

**中文标题：** MCBound：刻画并分类内存/计算受限 HPC 作业的在线框架

**所属 Session：** [Performance Analysis](index.md) · [SC 2024](../index.md)

**作者：** Francesco Antici, Andrea Bartolini, Zeynep Kiziltan, Ozalp Babaoglu, Yuetsu Kodama

**来源：** SC 2024，pp. 885–899；[DOI](https://doi.org/10.1109/SC41406.2024.00062)

## 英文摘要

Modern High-Performance Computing (HPC) systems play a fundamental role in driving scientific research, as they execute computationally intensive jobs originating from diverse domains. However, HPC jobs are characterized by conflicting computational requirements, which may cause inefficiencies in resource usage, system throughput and energy consumption. One approach to tackling this problem is to distinguish between memory-bound and compute-bound jobs at their submission time, with the goal of making informed decisions about their execution. In this paper, we present MCBound, the first online data-driven framework to classify HPC jobs as memory/compute-bound before job execution, without user intervention. We propose a systematic characterization technique to generate a reference dataset from historical data for initial classification model training. Using the proposed characterization technique, we analyze the data of 2.2 million job runs on the Supercomputer Fugaku1, a production HPC system installed at the RIKEN Center for Computational Science, in Japan. We implement MCBound for Fugaku and classify the jobs executed during February 2024. Our approach is proven effective, as it obtains an F1-macro average score of at least 0.89 as prediction quality, while incurring a negligible overhead on the system’s operations. Our Python-based implementation of MCBound can be seamlessly configured and deployed in other HPC systems.

## 中文摘要

现代高性能计算（HPC）系统在推动科学研究方面发挥着基础性作用，它们执行来自不同领域的计算密集型作业。然而，HPC 作业具有相互冲突的计算需求特征，这可能导致资源使用、系统吞吐量和能耗方面的低效。解决该问题的一种方法是在作业提交时区分内存受限作业与计算受限作业，从而对其执行做出有依据的决策。本文提出 MCBound，首个数据驱动的在线框架，能够在作业执行前、无需用户干预地将 HPC 作业分类为内存受限/计算受限。我们提出一种系统化的特征刻画技术，从历史数据生成参考数据集，用于初始分类模型的训练。利用所提出的特征刻画技术，我们分析了日本 RIKEN 计算科学中心安装的生产级 HPC 系统 Supercomputer Fugaku 上 220 万次作业运行的数据。我们为 Fugaku 实现了 MCBound，并对 2024 年 2 月期间执行的作业进行了分类。我们的方法被证明是有效的：其预测质量的 F1-macro 平均得分至少为 0.89，同时对系统运行带来的开销可以忽略不计。我们基于 Python 的 MCBound 实现可以无缝地配置并部署到其他 HPC 系统中。

## 中文关键词

HPC 作业分类；内存受限作业；计算受限作业；在线框架；作业特征刻画

[返回 Performance Analysis](index.md) · [SC 2024 主页](../index.md)
