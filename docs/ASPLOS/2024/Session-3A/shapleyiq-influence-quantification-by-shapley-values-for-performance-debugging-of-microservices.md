---
title: "ShapleyIQ: Influence Quantification by Shapley Values for Performance Debugging of Microservices"
description: "ASPLOS 2024 · Session 3A · ShapleyIQ：面向微服务性能调试的 Shapley 值影响量化"
tags:
  - "ASPLOS2024"
  - "microservices"
  - "Shapley value"
  - "root cause analysis"
---

# ShapleyIQ: Influence Quantification by Shapley Values for Performance Debugging of Microservices

**中文标题：** ShapleyIQ：面向微服务性能调试的 Shapley 值影响量化

**所属 Session：** [Session 3A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Ye Li, Jian Tan, Bin Wu, Xiao He, Feifei Li

**来源：** ASPLOS 2024 第 4 卷，pp. 287–323；[DOI](https://doi.org/10.1145/3623278.3624771)

## 英文摘要

Years of experience in operating large-scale microservice systems strengthens our belief that their individual components, with inevitable anomalies, still demand a quantification of the influences on the end-to-end performance indicators. On a causal graph that represents the complex dependencies between the system components, the scatteredly detected anomalies, even when they look similar, could have different implications with contrastive remedial actions. To this end, we design ShapleyIQ, an online monitoring and diagnosis service that can effectively improve the system stability. It is guided by rigorous analysis on Shapley values for a causal graph. Notably, a new property on splitting invariance addresses the challenging exponential computation complexity problem of generic Shapley values by decomposition. This service has been deployed on a core infrastructure system on Alibaba Cloud, for over a year with more than 15,000 operations for 86 services across 2,546 machines. Since then, it has drastically improved the DevOps efficiency, and the system failures have been significantly reduced by 83.3%. We also conduct an offline evaluation on an open source microservice system TrainTicket, which is to pinpoint the root causes of the performance issues in hindsight. Extensive experiments and test cases show that our system can achieve 97.3% accuracy in identifying the top-1 root causes for these datasets, which significantly outperforms baseline algorithms by at least 28.7% in absolute difference.

## 中文摘要

在运营大规模微服务系统的多年经验中，我们愈发确信：这些系统中不可避免地存在异常的各个独立组件，仍然需要对端到端性能指标的影响进行量化。在刻画系统组件之间复杂依赖关系的因果图上，那些零散检测到的异常即使看起来相似，也可能具有不同的含义，需要采取相反的补救措施。为此，我们设计了 ShapleyIQ，一个能够有效提升系统稳定性的在线监控与诊断服务。它以针对因果图的 Shapley 值的严谨分析为指导。值得注意的是，一个新提出的分裂不变性（splitting invariance）性质通过分解化解了通用 Shapley 值极具挑战的指数级计算复杂度问题。该服务已部署在阿里云的一个核心基础设施系统上超过一年，为 2546 台机器上 86 个服务执行了超过 15000 次操作。自部署以来，它大幅提升了 DevOps 效率，系统故障显著减少了 83.3%。我们还在开源微服务系统 TrainTicket 上进行了离线评估，以事后定位性能问题的根因。大量实验与测试用例表明，我们的系统在这些数据集上识别 top-1 根因的准确率达到 97.3%，在绝对差值上至少优于基线算法 28.7%。

## 英文关键词

microservices ; Shapley value ; root cause analysis ; causal graph ; performance debugging

## 中文关键词

微服务；Shapley 值；根因分析；因果图；性能调试

[返回 Session 3A](index.md) · [ASPLOS 2024 主页](../index.md)