---
title: "Removing Obstacles before Breaking Through the Memory Wall: A Close Look at HBM Errors in the Field"
description: "ATC 2024 · Reliability · 突破内存墙之前先扫除障碍：深入考察实际生产中的 HBM 错误"
tags:
  - "ATC2024"
  - "high-bandwidth memory"
  - "DRAM error"
  - "failure prediction"
---

# Removing Obstacles before Breaking Through the Memory Wall: A Close Look at HBM Errors in the Field

**中文标题：** 突破内存墙之前先扫除障碍：深入考察实际生产中的 HBM 错误

**所属 Session：** [Reliability](index.md) · [ATC 2024](../index.md)

**作者：** Ronglong Wu, Shuyue Zhou, Jiahao Lu, Zhirong Shen, Zikang Xu, Jiwu Shu, Kunlin Yang, Feilong Lin, Yiming Zhang

**来源：** ATC 2024，pp. 851–868；[官方页面](https://www.usenix.org/conference/atc24/presentation/wu-ronglong)

## 英文摘要

High-bandwidth memory (HBM) is regarded as a promising technology for fundamentally overcoming the memory wall. It stacks up multiple DRAM dies vertically to dramatically improve the memory access bandwidth. However, this architecture also comes with more severe reliability issues, since HBM not only inherits error patterns of the conventional DRAM, but also introduces new error causes. In this paper, we conduct the first systematical study on HBM errors, which cover over 460 million error events collected from nineteen data centers and span over two years of deployment under a variety of services. Through error analyses and methodology validations, we confirm that the HBM exhibits different error patterns from conventional DRAM, in terms of spatial locality, temporal correlation, and sensor metrics which make empirical prediction models for DRAM error prediction ineffective for HBM. We design and implement Calchas , a hierarchical failure prediction framework for HBM based on our findings, which integrate spatial, temporal, and sensor information from various device levels to predict upcoming failures. The results demonstrate the feasibility of failure prediction across hierarchical levels.

## 中文摘要

高带宽内存（HBM）被视为从根本上突破内存墙的一项有前景的技术。它垂直堆叠多个 DRAM die，从而大幅提升内存访问带宽。然而，这种架构也带来了更严重的可靠性问题，因为 HBM 不仅继承了传统 DRAM 的错误模式，还引入了新的错误成因。本文开展了首个针对 HBM 错误的系统性研究，涵盖从十九个数据中心收集的超过 4.6 亿个错误事件，跨越两年多、多种服务下的部署。通过错误分析和方法学验证，我们确认 HBM 在空间局部性、时间相关性和传感器指标方面表现出与传统 DRAM 不同的错误模式，这使得面向 DRAM 错误预测的经验预测模型对 HBM 失效。基于我们的发现，我们设计并实现了 Calchas，一个面向 HBM 的分层故障预测框架，它融合来自各设备层级的空间、时间和传感器信息来预测即将发生的故障。结果证明了跨层级故障预测的可行性。

## 英文关键词

high-bandwidth memory ; DRAM error ; failure prediction ; spatial locality ; temporal correlation

## 中文关键词

高带宽内存；DRAM 错误；故障预测；空间局部性；时间相关性

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
