---
title: "Enabling Low Latency for ECQF based Flow Aggregation Scheduling in Time-Sensitive Networking"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · 在时间敏感网络中实现基于 ECQF 的流聚合调度的低延迟"
tags:
  - "DAC2024"
  - "Traffic Sheduling"
  - "Time-Sensitive Networking (TSN)"
  - "Enhanced Cyclic Queuing and Forwarding (ECQF)"
---

# Enabling Low Latency for ECQF based Flow Aggregation Scheduling in Time-Sensitive Networking

**中文标题：** 在时间敏感网络中实现基于 ECQF 的流聚合调度的低延迟

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Ping Liu, Tong Zhang, Xiaoqin Feng, Yanying Ma, Fengyuan Ren

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a196；[DOI](https://doi.org/10.1145/3649329.3655941)

## 英文摘要

Cyclic Queuing and Forwarding (CQF) configures the same cycle length on the flow path, resulting in certain flows unschedulable. Enhanced CQF (ECQF) based flow aggregation utilizes variable cycle length to address this issue. However, it remains a conceptual model without a concrete implementation. In this paper, we propose a jointly optimize aggregation cycle and flows' offsets (JACO) mechanism to achieve ECQF-based flow aggregation. We also design an incremental heuristic algorithm for JACO. Finally, we evaluate the performance of JACO in different scenarios using OMNet++ simulation platform. Compared with ECQF, the results show that JACO reduces latency and improves resource utilization.

## 中文摘要

循环队列与转发（CQF）在流路径上配置相同的周期长度，导致某些流无法被调度。基于增强型 CQF（ECQF）的流聚合利用可变周期长度来解决这一问题。然而，它仍是一个概念模型，缺少具体实现。本文提出一种联合优化聚合周期与流偏移（JACO）机制，以实现基于 ECQF 的流聚合。我们还为 JACO 设计了一种增量式启发式算法。最后，我们使用 OMNet++ 仿真平台在不同场景下评估了 JACO 的性能。结果表明，与 ECQF 相比，JACO 降低了延迟并提高了资源利用率。

## 英文关键词

Traffic Sheduling ; Time-Sensitive Networking (TSN) ; Enhanced Cyclic Queuing and Forwarding (ECQF) ; Flow aggregation ; Latency reduction

## 中文关键词

流量调度；时间敏感网络（TSN）；增强型循环队列与转发（ECQF）；流聚合；延迟降低

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
