---
title: "MSFRD: Mutation Similarity based SSD Failure Rating and Diagnosis for Complex and Volatile Production Environments"
description: "ATC 2024 · Reliability · MSFRD：面向复杂多变生产环境的基于突变相似性的 SSD 故障评级与诊断"
tags:
  - "ATC2024"
  - "SSD failure"
  - "Telemetry"
  - "mutation similarity"
---

# MSFRD: Mutation Similarity based SSD Failure Rating and Diagnosis for Complex and Volatile Production Environments

**中文标题：** MSFRD：面向复杂多变生产环境的基于突变相似性的 SSD 故障评级与诊断

**所属 Session：** [Reliability](index.md) · [ATC 2024](../index.md)

**作者：** Yuqi Zhang, Tianyi Zhang, Wenwen Hao, Shuyang Wang, Na Liu, Xing He, Yang Zhang, Weixin Wang, Yongguang Cheng, Huan Wang, Jie Xu, Feng Wang, Bo Jiang, Yongwong Gwon, Jongsung Na, Zoe Kim, Geunrok Oh

**来源：** ATC 2024，pp. 869–884；[官方页面](https://www.usenix.org/conference/atc24/presentation/zhang-yuqi)

## 英文摘要

SSD failures have an increasing impact on storage reliability and performance in data centers. Some manufacturers have customized fine-grained Telemetry attributes to analyze and identify SSD failures. Based on Telemetry data, this paper proposes the mutation similarity based failure rating and diagnosis (MSFRD) scheme to predict failures in dynamic environment of data centers and improve failure handling efficiency. MSFRD dynamically detects the internal mutations of SSDs in real time and measures their similarity to the mutations of historical failed SSDs and healthy SSDs for failure prediction and early rating. Based on the rating, unavailable SSDs with serious failures are handled immediately, while available SSDs with less serious failures will be continuously tracked and diagnosed. The MSFRD is evaluated on real Telemetry datasets collected from large-scale SSDs in data centers. Compared with the existing schemes, MSFRD improves precision by 23.8% and recall by 38.9% on average for failure prediction. The results also show the effectiveness of MSFRD on failure rating and progressive diagnosis.

## 中文摘要

SSD 故障对数据中心存储可靠性和性能的影响日益增大。一些厂商定制了细粒度的 Telemetry 属性来分析和识别 SSD 故障。基于 Telemetry 数据，本文提出基于突变相似性的故障评级与诊断（MSFRD）方案，以预测数据中心动态环境中的故障并提升故障处理效率。MSFRD 实时动态检测 SSD 的内部突变，并度量这些突变与历史故障 SSD 及健康 SSD 突变的相似性，用于故障预测和早期评级。基于评级，存在严重故障的不可用 SSD 会被立即处理，而故障较轻的可用 SSD 将被持续跟踪与诊断。MSFRD 在从数据中心大规模 SSD 收集的真实 Telemetry 数据集上进行了评估。与现有方案相比，MSFRD 在故障预测上平均将精确率提升 23.8%、召回率提升 38.9%。结果还表明 MSFRD 在故障评级和渐进式诊断上的有效性。

## 英文关键词

SSD failure ; Telemetry ; mutation similarity ; failure rating ; failure diagnosis

## 中文关键词

SSD 故障；Telemetry；突变相似性；故障评级；故障诊断

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
