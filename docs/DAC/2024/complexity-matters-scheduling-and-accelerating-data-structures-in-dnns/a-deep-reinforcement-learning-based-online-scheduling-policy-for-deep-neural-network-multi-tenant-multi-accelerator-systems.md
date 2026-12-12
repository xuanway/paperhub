---
title: "Deep Reinforcement Learning based Online Scheduling Policy for Deep Neural Network Multi-Tenant Multi-Accelerator Systems"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · 面向深度神经网络多租户多加速器系统的基于深度强化学习的在线调度策略"
tags:
  - "DAC2024"
  - "deep reinforcement learning"
  - "online scheduling"
  - "multi-tenant systems"
---

# Deep Reinforcement Learning based Online Scheduling Policy for Deep Neural Network Multi-Tenant Multi-Accelerator Systems

**中文标题：** 面向深度神经网络多租户多加速器系统的基于深度强化学习的在线调度策略

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Francesco Blanco, Enrico Russo, Maurizio Palesi, Davide Patti, Giuseppe Ascia, Vincenzo Catania

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a236；[DOI](https://doi.org/10.1145/3649329.3657319)

## 英文摘要

Currently, there is a growing trend of outsourcing the execution of DNNs to cloud services. For service providers, managing multitenancy and ensuring high-quality service delivery, particularly in meeting stringent execution time constraints, assumes paramount importance, all while endeavoring to maintain cost-effectiveness. In this context, the utilization of heterogeneous multi-accelerator systems becomes increasingly relevant. This paper presents RELMAS, a low-overhead deep reinforcement learning algorithm designed for the online scheduling of DNNs in multi-tenant environments, taking into account the dataflow heterogeneity of accelerators and memory bandwidths contentions. By doing so, service providers can employ the most efficient scheduling policy for user requests, optimizing Service-Level-Agreement (SLA) satisfaction rates and enhancing hardware utilization. The application of RELMAS to a heterogeneous multi-accelerator system composed of various instances of Simba and Eyeriss sub-accelerators resulted in up to a 173% improvement in SLA satisfaction rate compared to state-of-the-art scheduling techniques across different workload scenarios, with less than a 1.5% energy overhead.

## 中文摘要

当前，将 DNN 的执行外包给云服务已成为日益增长的趋势。对服务提供商而言，在努力保持成本效益的同时，管理多租户并确保高质量的服务交付，尤其是在满足严苛的执行时间约束方面，具有至关重要的意义。在此背景下，异构多加速器系统的使用变得愈发相关。本文提出 RELMAS，一种低开销的深度强化学习算法，专为多租户环境下的 DNN 在线调度而设计，并考虑了加速器的数据流异构性与内存带宽争用。通过这种方式，服务提供商可以为用户请求采用最高效的调度策略，从而优化服务等级协议（SLA）满足率并提升硬件利用率。将 RELMAS 应用于由多种 Simba 与 Eyeriss 子加速器实例构成的异构多加速器系统后，在不同工作负载场景下相比最先进的调度技术，SLA 满足率最多提升了 173%，而能耗开销低于 1.5%。

## 英文关键词

deep reinforcement learning ; online scheduling ; multi-tenant systems ; heterogeneous accelerators ; SLA satisfaction rate

## 中文关键词

深度强化学习；在线调度；多租户系统；异构加速器；SLA 满足率

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
