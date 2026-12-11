---
title: "Ursa: Lightweight Resource Management for Cloud-Native Microservices"
description: "HPCA 2024 · Datacenter & Networks"
tags:
  - "HPCA2024"
  - "Datacenter & Networks"
---

# Ursa: Lightweight Resource Management for Cloud-Native Microservices

**作者：** Yanqi Zhang, Zhuangzhuang Zhou, Christina Delimitrou（Cornell University）；Sameh Elnikety（Microsoft Research）

**会议：** HPCA 2024，pp. 954–969；[DOI](https://doi.org/10.1109/HPCA57654.2024.00077)

---

## 中文标题

Ursa：面向云原生微服务的轻量级资源管理

## 英文摘要

Resource management for cloud-native microservices has attracted a lot of recent attention. Previous work has shown that machine learning (ML)-driven approaches outperform traditional techniques, such as autoscaling, in terms of both SLA maintenance and resource efficiency. However, ML-driven approaches also face challenges including lengthy data collection processes and limited scalability. We present Ursa, a lightweight resource management system for cloud-native microservices that addresses these challenges. Ursa uses an analytical model that decomposes the end-to-end SLA into per-service SLA, and maps per-service SLA to individual resource allocations per microservice tier. To speed up the exploration process and avoid prolonged SLA violations, Ursa explores each microservice individually, and swiftly stops exploration if latency exceeds its SLA. We evaluate Ursa on a set of representative and end-to-end microservice topologies, including a social network, media service and video processing pipeline, each consisting of multiple classes and priorities of requests with different SLAs, and compare it against two representative ML-driven systems, Sinan and Firm. Compared to these ML-driven approaches, Ursa provides significant advantages: It shortens the data collection process by more than 128×, and its control plane is 43× faster than ML-driven approaches. At the same time, Ursa does not sacrifice resource efficiency or SLAs. During online deployment, Ursa reduces the SLA violation rate by 9.0% up to 49.9%, and reduces CPU allocation by up to 86.2% compared to ML-driven approaches.

## 中文摘要

云原生微服务的资源管理近来颇受关注。此前工作表明，机器学习（ML）驱动的方法在 SLA 维持与资源效率两方面都优于自动扩缩容等传统技术。然而，ML 驱动的方法也面临挑战，包括耗时的数据收集过程与有限的可扩展性。我们提出 Ursa——一个面向云原生微服务的轻量级资源管理系统，以应对这些挑战。Ursa 使用一个分析模型，将端到端 SLA 分解为各服务级 SLA，并把各服务级 SLA 映射为每个微服务层的具体资源分配。为加速探索过程并避免长时间的 SLA 违例，Ursa 逐个探索每个微服务，并在时延超过其 SLA 时迅速停止探索。我们在一组具代表性且端到端的微服务拓扑上评估 Ursa，包括社交网络、媒体服务与视频处理流水线，每个拓扑都包含具有不同 SLA 的多类别、多优先级请求；并将其与两个代表性的 ML 驱动系统 Sinan 与 Firm 进行比较。相比这些 ML 驱动方法，Ursa 具有显著优势：它将数据收集过程缩短 128× 以上，控制平面比 ML 驱动方法快 43×。同时，Ursa 并未牺牲资源效率或 SLA。在线部署期间，相比 ML 驱动方法，Ursa 将 SLA 违例率降低 9.0% 至 49.9%，并将 CPU 分配降低最高 86.2%。

## 英文关键词

Microservices; Resource management; SLA

## 中文关键词

微服务；资源管理；服务等级协议

[返回 Session 7C](index.md) · [HPCA 2024 主页](../index.md)
