---
title: "Characterizing Power Management Opportunities for LLMs in the Cloud"
description: "ASPLOS 2024 · Session 4C · 刻画云中 LLM 的功耗管理机遇"
tags:
  - "ASPLOS2024"
  - "Large language models"
  - "power usage"
  - "cloud"
---

# Characterizing Power Management Opportunities for LLMs in the Cloud

**中文标题：** 刻画云中 LLM 的功耗管理机遇

**所属 Session：** [Session 4C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Pratyush Patel, Esha Choukse, Chaojie Zhang, Íñigo Goiri, Brijesh Warrier, Nithish Mahalingam, Ricardo Bianchini

**来源：** ASPLOS 2024 第 3 卷，pp. 207–222；[DOI](https://doi.org/10.1145/3620666.3651329)

## 英文摘要

Recent innovation in large language models (LLMs), and their myriad use cases have rapidly driven up the compute demand for datacenter GPUs. Several cloud providers and other enterprises plan to substantially grow their datacenter capacity to support these new workloads. A key bottleneck resource in datacenters is power, which LLMs are quickly saturating due to their rapidly increasing model sizes. We extensively characterize the power consumption patterns of a variety of LLMs and their configurations. We identify the differences between the training and inference power consumption patterns. Based on our analysis, we claim that the average and peak power utilization in LLM inference clusters should not be very high. Our deductions align with data from production LLM clusters, revealing that inference workloads offer substantial headroom for power oversubscription. However, the stringent set of telemetry and controls that GPUs offer in a virtualized environment make it challenging to build a reliable and robust power management framework. We leverage the insights from our characterization to identify opportunities for better power management. As a detailed use case, we propose a new framework called POLCA, which enables power oversubscription in LLM inference clouds. POLCA is robust, reliable, and readily deployable. Using open-source models to replicate the power patterns observed in production, we simulate POLCA and demonstrate that we can deploy 30% more servers in existing clusters with minimal performance loss.

## 中文摘要

近期大语言模型（LLM）的创新及其众多用例，迅速推高了数据中心 GPU 的计算需求。多家云服务提供商和其他企业计划大幅扩充其数据中心容量以支持这些新工作负载。数据中心的一个关键瓶颈资源是电力，而随着模型规模快速增长，LLM 正在迅速耗尽这一资源。我们对多种 LLM 及其配置的功耗模式进行了广泛刻画。我们识别出训练与推理功耗模式之间的差异。基于我们的分析，我们认为 LLM 推理集群的平均功耗与峰值功耗利用率不应过高。我们的推论与生产环境中 LLM 集群的数据相吻合，表明推理工作负载为功率超额订阅（power oversubscription）提供了可观的空间。然而，GPU 在虚拟化环境中提供的严格遥测（telemetry）与控制手段，使得构建可靠且健壮的功耗管理框架颇具挑战。我们利用刻画所得洞见来识别改进功耗管理的机会。作为一个具体用例，我们提出了一个名为 POLCA 的新框架，它能够在 LLM 推理云中实现功率超额订阅。POLCA 健壮、可靠且易于部署。我们使用开源模型复现生产环境中观察到的功耗模式，对 POLCA 进行模拟，并证明可以在现有集群中多部署 30% 的服务器，而性能损失极小。

## 英文关键词

Large language models ; power usage ; cloud ; datacenters ; GPUs ; power oversubscription ; profiling

## 中文关键词

大语言模型；功耗；云；数据中心；GPU；功率超额订阅；性能剖析

[返回 Session 4C](index.md) · [ASPLOS 2024 主页](../index.md)