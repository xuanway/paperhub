---
title: "Harmonizing Efficiency and Practicability: Optimizing Resource Utilization in Serverless Computing with Jiagu"
description: "ATC 2024 · Cloud Computing · 协调效率与实用性：用 Jiagu 优化无服务器计算中的资源利用率"
tags:
  - "ATC2024"
  - "serverless computing"
  - "resource utilization"
  - "overcommitment"
---

# Harmonizing Efficiency and Practicability: Optimizing Resource Utilization in Serverless Computing with Jiagu

**中文标题：** 协调效率与实用性：用 Jiagu 优化无服务器计算中的资源利用率

**所属 Session：** [Cloud Computing](index.md) · [ATC 2024](../index.md)

**作者：** Qingyuan Liu, Yanning Yang, Dong Du, Yubin Xia, Ping Zhang, Jia Feng, James R. Larus, Haibo Chen

**来源：** ATC 2024，pp. 1–18；[官方页面](https://www.usenix.org/conference/atc24/presentation/liu-qingyuan)

## 英文摘要

Current serverless platforms struggle to optimize resource utilization due to their dynamic and fine-grained nature. Conventional techniques like overcommitment and autoscaling fall short, often sacrificing utilization for practicability or incurring performance trade-offs. Overcommitment requires predicting performance to prevent QoS violation, introducing trade-off between prediction accuracy and overheads. Autoscaling requires scaling instances in response to load fluctuations quickly to reduce resource wastage, but more frequent scaling also leads to more cold start overheads. This paper introduces JIAGU to harmonize efficiency with practicability through two novel techniques. First, pre-decision scheduling achieves accurate prediction while eliminating overheads by decoupling prediction and scheduling. Second, dual-staged scaling achieves frequent adjustment of instances with minimum overhead. We have implemented a prototype and evaluated it using real-world applications and traces from the public cloud platform. Our evaluation shows a 54.8% improvement in deployment density over commercial clouds (with Kubernetes) while maintaining QoS, and 81.0%–93.7% lower scheduling costs and a 57.4%–69.3% reduction in cold start latency compared to existing QoS-aware schedulers.

## 中文摘要

当前的 serverless 平台由于其动态且细粒度的特性而难以优化资源利用率。超卖（overcommitment）和自动伸缩（autoscaling）等传统技术力有不逮，往往会为了实用性而牺牲利用率，或者带来性能折衷。超卖需要预测性能以避免 QoS 违规，从而在预测精度与开销之间引入折衷。自动伸缩需要快速调整实例以响应负载波动，从而减少资源浪费，但更频繁的伸缩也会带来更多的冷启动开销。本文提出 Jiagu，通过两项新颖技术协调效率与实用性。第一，预决策调度（pre-decision scheduling）通过将预测与调度解耦，在获得准确预测的同时消除开销。第二，两阶段伸缩（dual-staged scaling）以最小开销实现对实例的频繁调整。我们实现了一个原型，并使用真实应用以及来自公有云平台的 trace 对其进行了评估。评估表明：在保持 QoS 的前提下，与商用云（使用 Kubernetes）相比部署密度提升 54.8%；与现有的 QoS 感知调度器相比，调度成本降低 81.0%–93.7%，冷启动延迟降低 57.4%–69.3%。

## 英文关键词

serverless computing ; resource utilization ; overcommitment ; cold start ; autoscaling

## 中文关键词

无服务器计算；资源利用率；超卖；冷启动；自动伸缩

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
