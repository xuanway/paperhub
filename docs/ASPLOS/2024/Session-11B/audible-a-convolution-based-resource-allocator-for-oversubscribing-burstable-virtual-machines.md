---
title: "AUDIBLE: A Convolution-Based Resource Allocator for Oversubscribing Burstable Virtual Machines"
description: "ASPLOS 2024 · Session 11B · AUDIBLE：面向突发型虚拟机超售的基于卷积的资源分配器"
tags:
  - "ASPLOS2024"
  - "burstable virtual machine"
  - "resource oversubscription"
  - "server capacity violation"
---

# AUDIBLE: A Convolution-Based Resource Allocator for Oversubscribing Burstable Virtual Machines

**中文标题：** AUDIBLE：面向突发型虚拟机超售的基于卷积的资源分配器

**所属 Session：** [Session 11B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Seyedali Jokar Jandaghi, Kaveh Mahdaviani, Amirhossein Mirhosseini, Sameh Elnikety, Cristiana Amza, Bianca Schroeder

**来源：** ASPLOS 2024 第 3 卷，pp. 119–132；[DOI](https://doi.org/10.1145/3620666.3651376)

## 英文摘要

In an effort to increase the utilization of data center resources cloud providers have introduced a new type of virtual machine (VM) offering, called a burstable VM (BVM). Our work is the first to study the characteristics of burstable VMs (based on traces from production systems at a major cloud provider) and resource allocation approaches for BVM workloads. We propose new approaches for BVM resource allocation and use extensive simulations driven by field data to compare them with two baseline approaches used in practice. We find that traditional approaches based on using a fixed oversubscription ratio or based on the Central Limit Theorem do not work well for BVMs: They lead to either low utilization or high server capacity violation rates. Based on the lessons learned from our workload study, we develop a new approach to BVM scheduling, called Audible, using a non-parametric statistical model, which makes the approach light-weight and workload independent, and obviates the need for training machine learning models and for tuning their parameters. We show that Audible achieves high system utilization while being able to enforce stringent requirements on server capacity violations.

## 中文摘要

为提高数据中心资源的利用率，云服务提供商推出了一种新型虚拟机（VM）产品，称为突发型虚拟机（BVM）。我们的工作是首个研究突发型虚拟机特性的工作（基于某大型云服务商生产系统的跟踪数据），也是首个研究 BVM 工作负载资源分配方法的工作。我们提出了新的 BVM 资源分配方法，并使用由现场数据驱动的大规模仿真，将它们与实际中使用的两种基线方法进行比较。我们发现，基于固定超售比例或基于中心极限定理的传统方法对 BVM 并不适用：它们要么导致低利用率，要么导致高服务器容量违约率。基于从工作负载研究中获得的经验，我们开发了一种新的 BVM 调度方法，称为 Audible，它使用非参数统计模型，使该方法轻量且与工作负载无关，并且无需训练机器学习模型、也无需调整其参数。我们表明，Audible 在实现高系统利用率的同时，能够对服务器容量违约施加严格的约束。

## 英文关键词

burstable virtual machine ; resource oversubscription ; server capacity violation ; non-parametric statistical model ; system utilization

## 中文关键词

突发型虚拟机；资源超售；服务器容量违约；非参数统计模型；系统利用率

[返回 Session 11B](index.md) · [ASPLOS 2024 主页](../index.md)