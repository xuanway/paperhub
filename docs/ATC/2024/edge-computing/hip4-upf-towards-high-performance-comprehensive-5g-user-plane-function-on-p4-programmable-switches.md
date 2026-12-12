---
title: "HiP4-UPF: Towards High-Performance Comprehensive 5G User Plane Function on P4 Programmable Switches"
description: "ATC 2024 · Edge Computing · HiP4-UPF：面向 P4 可编程交换机的高性能全功能 5G 用户面功能"
tags:
  - "ATC2024"
  - "5G user plane function"
  - "P4 programmable switch"
  - "rule storage"
---

# HiP4-UPF: Towards High-Performance Comprehensive 5G User Plane Function on P4 Programmable Switches

**中文标题：** HiP4-UPF：面向 P4 可编程交换机的高性能全功能 5G 用户面功能

**所属 Session：** [Edge Computing](index.md) · [ATC 2024](../index.md)

**作者：** Zhixin Wen, Guanhua Yan

**来源：** ATC 2024，pp. 303–320；[官方页面](https://www.usenix.org/conference/atc24/presentation/wen)

## 英文摘要

Due to better cost benefits, P4 programmable switches have been considered in a few recent works to implement 5G User Plane Function (UPF). To circumvent limited resources on P4 programmable switches, they either ignore some essential UPF features or resort to a hybrid deployment approach which requires extra resources. This work is aimed to improve the performance of UPFs with comprehensive features which, except packet buffering, are deployable entirely on commodity P4 programmable switches. We build a baseline UPF based on prior work and analyze its key performance bottlenecks. We propose a three-tiered approach to optimize rule storage on the switch ASICs. We also develop a novel scheme that combines pendulum table access and selective usage pulling to reduce the operational latency of the UPF. Using a commodity P4 programmable switch, the experimental results show that our UPF implementation can support twice as many mobile devices as the baseline UPF and 1.9 times more than SD-Fabric. Our work also improves the throughputs in three common types of 5G call flows by 9-619% over the UPF solutions in two open-source 5G network emulators.

## 中文摘要

由于具有更好的成本效益，近期一些工作考虑使用 P4 可编程交换机来实现 5G 用户面功能（UPF）。为规避 P4 可编程交换机上有限的资源，这些工作要么忽略某些必要的 UPF 特性，要么采用需要额外资源的混合部署方式。本工作旨在提升具备全面特性的 UPF 的性能，这些特性除数据包缓冲之外均可完全部署在商用 P4 可编程交换机上。我们基于先前的工作构建了一个基线 UPF，并分析其关键性能瓶颈。我们提出一种三层方法来优化交换机 ASIC 上的规则存储。我们还设计了一种新颖的方案，将摆表访问（pendulum table access）与选择性用量拉取（selective usage pulling）相结合，以降低 UPF 的运行延迟。在商用 P4 可编程交换机上的实验结果表明，我们的 UPF 实现可支持的移动设备数量是基线 UPF 的两倍，比 SD-Fabric 多 1.9 倍。与两个开源 5G 网络仿真器中的 UPF 方案相比，我们的工作还将三种常见 5G 通话流程的吞吐量提升了 9-619%。

## 英文关键词

5G user plane function ; P4 programmable switch ; rule storage ; call flow ; throughput

## 中文关键词

5G 用户面功能；P4 可编程交换机；规则存储；通话流程；吞吐量

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
