---
title: "Understanding Data Movement Patterns in HPC: A NERSC Case Study"
description: "SC 2024 · Analysis of HPC Systems · 理解 HPC 中的数据移动模式：NERSC 案例研究"
tags:
  - "SC2024"
  - "Data Movement and Memory"
  - "Performance Evaluation and/or Optimization Tools"
  - "Resource Management"
---

# Understanding Data Movement Patterns in HPC: A NERSC Case Study

**中文标题：** 理解 HPC 中的数据移动模式：NERSC 案例研究

**所属 Session：** [Analysis of HPC Systems](index.md) · [SC 2024](../index.md)

**作者：** Anna Giannakou, Damian Hazen, Bjoern Enders, Lavanya Ramakrishnan, Nicholas J. Wright

**来源：** SC 2024，pp. 1111–1127；[DOI](https://doi.org/10.1109/SC41406.2024.00077)

## 英文摘要

Scientific experiments are producing unprecedented volumes of data with real-time High Performance Computing (HPC) needs. Understanding and ensuring efficient data movement in these emerging data-intensive workloads is becoming critical for successful workflow execution. The need for end-to-end that integrates compute, network, and storage resources across facilities is resulting in a new integrated infrastructure paradigm. In this paper, we present an extensive analysis of three years of network traffic data from NERSC and identify critical data movement trends while detecting bottlenecks that significantly curtail transfer performance. Our results show that data movement patterns have shifted in the three years, and current infrastructure cannot sufficiently handle competing transfers, leading up to 30% throughput degradation for individual flows. In addition, we provide design recommendations for data movement management in future integrated research infrastructures that aim to reduce data transfer latency, reducing overall time to scientific results.

## 中文摘要

科学实验正在产生前所未有的海量数据，并对高性能计算（HPC）提出了实时需求。理解并确保这些新兴数据密集型工作负载中高效的数据移动，正成为工作流成功执行的关键。跨设施整合计算、网络和存储资源的端到端需求，正在促成一种新的集成基础设施范式。本文对 NERSC 三年的网络流量数据进行了广泛分析，识别出关键的数据移动趋势，并检测出严重削弱传输性能的瓶颈。我们的结果表明，数据移动模式在这三年间发生了转变，而现有基础设施无法充分处理相互竞争的传输，导致单个流的吞吐量下降高达 30%。此外，我们为未来集成研究基础设施中的数据移动管理提出了设计建议，旨在降低数据传输延迟，从而缩短获得科学结果的总时间。

## 英文关键词

data movement, HPC,networks, performance, packet loss

## 中文关键词

数据移动；HPC；网络；性能；丢包

[返回 Analysis of HPC Systems](index.md) · [SC 2024 主页](../index.md)
