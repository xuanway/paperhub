---
title: "Atlas: Hybrid Cloud Migration Advisor for Interactive Microservices"
description: "EuroSys 2024 · Session J · Atlas：面向交互式微服务的混合云迁移顾问"
tags:
  - "EuroSys2024"
  - "microservices"
  - "placement"
  - "hybrid cloud"
---

# Atlas: Hybrid Cloud Migration Advisor for Interactive Microservices

**中文标题：** Atlas：面向交互式微服务的混合云迁移顾问

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Ka-Ho Chow（Georgia Institute of Technology）；Umesh Deshpande, Veera Deenadhayalan, Sangeetha Seshadri（IBM Research - Almaden）；Ling Liu（Georgia Institute of Technology）

**来源：** EuroSys 2024，pp. 870–887；[DOI](https://doi.org/10.1145/3627703.3629587)

## 英文摘要

Hybrid cloud provides an attractive solution to microservices for better resource elasticity. A subset of application components can be offloaded from the on-premises cluster to the cloud, where they can readily access additional resources. However, the selection of this subset is challenging because of the large number of possible combinations. A poor choice degrades the application performance, disrupts the critical services, and increases the cost to the extent of making the use of hybrid cloud unviable. This paper presents Atlas, a hybrid cloud migration advisor. Atlas uses a data-driven approach to learn how each user-facing API utilizes different components and their network footprints to drive the migration decision. It learns to accelerate the discovery of high-quality migration plans from millions and offers recommendations with customizable trade-offs among three quality indicators: end-to-end latency of user-facing APIs representing application performance, service availability, and cloud hosting costs. Atlas continuously monitors the application even after the migration for proactive recommendations. Our evaluation shows that Atlas can achieve 21% better API performance (latency) and 11% cheaper cost with less service disruption than widely used solutions.

## 中文摘要

混合云为微服务提供了一种颇具吸引力的解决方案，可获得更好的资源弹性。应用组件的子集可以从本地集群卸载（offload）到云端，在那里它们可以便捷地访问额外的资源。然而，由于可能的组合数量巨大，这一子集的选择具有挑战性。糟糕的选择会降低应用性能、破坏关键服务、推高成本，甚至使混合云的使用变得不可行。本文提出 Atlas，一个混合云迁移顾问。Atlas 采用数据驱动的方法，学习每个面向用户的 API 如何使用不同的组件及其网络足迹，以驱动迁移决策。它学会从数以百万计的迁移方案中加速发现高质量的迁移方案，并在三个质量指标之间给出可定制权衡的建议：代表应用性能的面向用户 API 的端到端时延、服务可用性以及云托管成本。即使在迁移之后，Atlas 仍会持续监控应用，以提供主动的建议。我们的评估表明，与广泛使用的解决方案相比，Atlas 可以实现好 21% 的 API 性能（时延）和便宜 11% 的成本，且服务中断更少。

## 英文关键词

microservices; placement; hybrid cloud; API; cyberattacks; machine learning

## 中文关键词

微服务；放置；混合云；API；网络攻击；机器学习

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
