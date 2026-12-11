---
title: "SmartOClock: Workload- and Risk-Aware Overclocking in the Cloud"
description: "ISCA 2024 · Session 4B · SmartOClock：云中负载感知与风险感知的超频技术"
tags:
  - "ISCA2024"
  - "Cloud Computing"
  - "Overclocking"
  - "Power Management"
---

# SmartOClock: Workload- and Risk-Aware Overclocking in the Cloud

**中文标题：** SmartOClock：云中负载感知与风险感知的超频技术

**所属 Session：** [Session 4B](index.md) · [ISCA 2024](../index.md)

**作者：** Jovan Stojkovic, Pulkit A. Misra, Inigo Goiri, Sam Whitlock, Esha Choukse, Mayukh Das, Chetan Bansal, Jason Lee, Zoey Sun, Haoran Qiu, Reed Zimmermann, Savyasachi Samal, Brijesh Warrier, Ashish Raniwala, Ricardo Bianchini

**来源：** ISCA 2024，pp. 437–451；[DOI](https://doi.org/10.1109/ISCA59077.2024.00040)

## 英文摘要

Operating server components beyond their voltage and power design limit (i.e., overclocking) enables improving performance and lowering cost for cloud workloads. However, overclocking can significantly degrade component lifetime, increase power draw, and cause power capping events, eventually diminishing the performance benefits. In this paper, we characterize the impact of overclocking on cloud workloads by studying their profiles from production deployments. Based on the characterization insights, we propose SmartOClock, the first distributed overclocking management platform specifically designed for cloud environments. SmartOClock is a workload-aware scheme that relies on power predictions to heterogeneously distribute the power budgets across its servers based on their needs and then enforce budget compliance locally, per-server, in a decentralized manner. SmartOClock reduces the tail latency by 9%, application cost by 30% and total energy consumption by 10% for latency-sensitive microservices on a 36-server deployment. Simulation analysis using production traces show that SmartOClock reduces the number of power capping events by up to 95% while increasing the overclocking success rate by up to 62%. We also describe lessons from building a first-of-its-kind overclockable cluster in Microsoft Azure for production experiments.

## 中文摘要

让服务器组件运行在超出其电压与功耗设计限制的状态（即超频，overclocking）能够为云工作负载提升性能并降低成本。然而，超频会显著缩短组件寿命、增加功耗抽取，并引发功率封顶（power capping）事件，最终削弱性能收益。本文通过研究生产部署中的负载画像，刻画了超频对云工作负载的影响。基于这些刻画洞见，我们提出 SmartOClock，这是首个专为云环境设计的分布式超频管理平台。SmartOClock 是一种负载感知方案，它依赖功耗预测，根据各服务器的需求在服务器之间异构地分配功率预算，随后以去中心化的方式在每台服务器本地落实预算合规。在 36 台服务器的部署上，针对时延敏感的微服务，SmartOClock 将尾部时延降低 9%、应用成本降低 30%、总能耗降低 10%。使用生产 trace 的仿真分析表明，SmartOClock 将功率封顶事件的数量最多减少 95%，同时将超频成功率最多提升 62%。我们还介绍了在 Microsoft Azure 中构建首个此类可超频集群以开展生产实验过程中得到的经验教训。

## 英文关键词

（原文未给出关键词）

## 中文关键词

超频；功耗预测；尾部时延；功率封顶；云工作负载

[返回 Session 4B](index.md) · [ISCA 2024 主页](../index.md)
