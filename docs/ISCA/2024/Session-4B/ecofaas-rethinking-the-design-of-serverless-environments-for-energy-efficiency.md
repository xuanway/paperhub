---
title: "EcoFaaS: Rethinking the Design of Serverless Environments for Energy Efficiency"
description: "ISCA 2024 · Session 4B · EcoFaaS：重新思考面向能效的无服务器环境设计"
tags:
  - "ISCA2024"
  - "serverless computing"
  - "energy efficiency"
  - "cloud computing"
---

# EcoFaaS: Rethinking the Design of Serverless Environments for Energy Efficiency

**中文标题：** EcoFaaS：重新思考面向能效的无服务器环境设计

**所属 Session：** [Session 4B](index.md) · [ISCA 2024](../index.md)

**作者：** Jovan Stojkovic, Nikoleta Iliakopoulou, Tianyin Xu, Hubertus Franke, Josep Torrellas

**来源：** ISCA 2024，pp. 471–486；[DOI](https://doi.org/10.1109/ISCA59077.2024.00042)

## 英文摘要

While serverless computing is increasingly popular, its energy and power consumption behavior is hardly explored. In this work, we perform a thorough characterization of the serverless environment and observe that it poses a set of challenges not effectively handled by existing energy-management schemes. Short serverless functions execute in opaque virtualized sandboxes, are idle for a large fraction of their invocation time, context switch frequently, and are co-located in a highly dynamic manner with many other functions of diverse properties. These features are a radical shift from more traditional application environments and require a new approach to manage energy and power. Driven by these insights, we design EcoFaaS, the first energy management framework for serverless environments. EcoFaaS takes a user-provided end-to-end application Service Level Objective (SLO). It then splits the SLO into per-function deadlines that minimize the total energy consumption. Based on the computed deadlines, EcoFaaS sets the optimal per-invocation core frequency using a prediction algorithm. The algorithm performs a fine-grained analysis of the execution time of each invocation, while taking into account the specific invocation inputs. To maximize efficiency, EcoFaaS splits the cores in a server into multiple Core Pools, where all the cores in a pool run at the same frequency and are controlled by a single scheduler. EcoFaaS dynamically changes the sizes and frequencies of the pools based on the current system state. We implement EcoFaaS on two open-source serverless platforms (OpenWhisk and KNative) and evaluate it using diverse serverless applications. Compared to state-of-the-art energy-management systems, EcoFaaS reduces the total energy consumption of serverless clusters by 42% while simultaneously reducing the tail latency by 34.8%.

## 中文摘要

尽管无服务器（serverless）计算日益流行，其能耗与功耗行为却鲜有研究。在本工作中，我们对无服务器环境进行了全面的刻画，并观察到它带来了一系列现有能量管理方案无法有效应对的挑战。短小的无服务器函数在不透明的虚拟化沙箱中执行，在其调用时间的很大比例上处于空闲状态，会频繁地进行上下文切换，并以高度动态的方式与众多属性各异的其他函数共同部署。这些特征相对更传统的应用环境是一种根本性转变，需要全新的能量与功耗管理方法。受这些洞见驱动，我们设计了 EcoFaaS，这是首个面向无服务器环境的能量管理框架。EcoFaaS 接收用户提供的端到端应用服务等级目标（SLO），随后将其拆分为能够最小化总能耗的各函数截止时间。基于计算出的截止时间，EcoFaaS 使用预测算法为每次调用设置最优的核心频率。该算法对每次调用的执行时间进行细粒度分析，同时考虑该次调用的具体输入。为最大化效率，EcoFaaS 将服务器中的核心划分为多个 Core Pool（核心池），同一池内的所有核心以相同频率运行，并由单一调度器控制。EcoFaaS 根据当前系统状态动态改变各池的规模与频率。我们在两个开源无服务器平台（OpenWhisk 与 KNative）上实现 EcoFaaS，并使用多样化的无服务器应用对其进行评估。与最先进的能量管理系统相比，EcoFaaS 将无服务器集群的总能耗降低 42%，同时将尾部时延降低 34.8%。

## 英文关键词

serverless computing; energy efficiency; cloud computing

## 中文关键词

无服务器计算；能效；云计算

[返回 Session 4B](index.md) · [ISCA 2024 主页](../index.md)
