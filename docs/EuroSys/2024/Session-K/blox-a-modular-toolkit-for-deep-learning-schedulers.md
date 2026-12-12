---
title: "Blox: A Modular Toolkit for Deep Learning Schedulers"
description: "EuroSys 2024 · Session K · Blox：面向深度学习调度器的模块化工具包"
tags:
  - "EuroSys2024"
  - "Deep learning"
  - "Cluster scheduling"
  - "Modular toolkit"
---

# Blox: A Modular Toolkit for Deep Learning Schedulers

**中文标题：** Blox：面向深度学习调度器的模块化工具包

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Saurabh Agarwal（University of Wisconsin-Madison）；Amar Phanishayee（Microsoft Research）；Shivaram Venkataraman（University of Wisconsin-Madison）

**来源：** EuroSys 2024，pp. 1093–1109；[DOI](https://doi.org/10.1145/3627703.3629583)

## 英文摘要

Deep Learning (DL) workloads have rapidly increased in popularity in enterprise clusters and several new cluster schedulers have been proposed in recent years to support these workloads. With rapidly evolving DL workloads, it is challenging to quickly prototype and compare scheduling policies across workloads. Further, as prior systems target different aspects of scheduling (resource allocation, placement, elasticity etc.), it is also challenging to combine these techniques and understand the overall benefits. To address these challenges we propose Blox, a modular toolkit which allows developers to compose individual components and realize diverse scheduling frameworks. We identify a set of core abstractions for DL scheduling, implement several existing schedulers using these abstractions, and verify the fidelity of these implementations by reproducing results from prior research. We also highlight how we can evaluate and compare existing schedulers in new settings: different workload traces, higher cluster load, change in DNN workloads and deployment characteristics. Finally, we showcase Blox's extensibility by composing policies from different schedulers, and implementing novel policies with minimal code changes. Blox is available at https://github.com/msr-fiddle/blox.

## 中文摘要

深度学习（DL）负载在企业集群中迅速普及，近年来已经提出了若干新的集群调度器来支持这些负载。随着 DL 负载的快速演进，针对不同负载快速地进行原型实现并比较调度策略颇具挑战。此外，由于先前的各个系统针对的是调度的不同方面（资源分配、放置、弹性等），要把这些技术组合起来并理解其整体收益同样困难。为应对这些挑战，我们提出 Blox，一个模块化工具包，它允许开发者组合单个组件并构建出多样化的调度框架。我们识别出一组用于 DL 调度的核心抽象，使用这些抽象实现了若干现有调度器，并通过复现先前研究的结果来验证这些实现的保真度。我们还展示了如何在新情境下评估和比较现有调度器：不同的负载轨迹、更高的集群负载、DNN 负载与部署特性的变化。最后，我们通过组合来自不同调度器的策略、并以极少的代码改动实现新颖的策略，展示了 Blox 的可扩展性。Blox 见 https://github.com/msr-fiddle/blox 。

## 英文关键词

Deep learning; Cluster scheduling; Modular toolkit; Scheduling policies; Workload traces

## 中文关键词

深度学习；集群调度；模块化工具包；调度策略；负载轨迹

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

## 代码与研究制品

- 代码仓库：[https://github.com/msr-fiddle/blox](https://github.com/msr-fiddle/blox)

以上入口来自论文正文或 Artifact 附录。

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
