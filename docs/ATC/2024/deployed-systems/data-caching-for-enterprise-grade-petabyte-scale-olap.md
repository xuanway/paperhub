---
title: "Data Caching for Enterprise-Grade Petabyte-Scale OLAP"
description: "ATC 2024 · Deployed Systems · 面向企业级 PB 级 OLAP 的数据缓存"
tags:
  - "ATC2024"
  - "OLAP"
  - "local cache"
  - "compute-storage decoupling"
---

# Data Caching for Enterprise-Grade Petabyte-Scale OLAP

**中文标题：** 面向企业级 PB 级 OLAP 的数据缓存

**所属 Session：** [Deployed Systems](index.md) · [ATC 2024](../index.md)

**作者：** Chunxu Tang, Bin Fan, Jing Zhao, Chen Liang, Yi Wang, Beinan Wang, Ziyue Qiu, Lu Qiu, Bowen Ding, Shouzhuo Sun, Saiguang Che, Jiaming Mai, Shouwei Chen, Yu Zhu, Jianjian Xie, Yao Li, Yangjun Zhang, Ke Wang, Mingmin Chen

**来源：** ATC 2024，pp. 901–916；[官方页面](https://www.usenix.org/conference/atc24/presentation/tang)

## 英文摘要

With the exponential growth of data and evolving use cases, petabyte-scale OLAP data platforms are increasingly adopting a model that decouples compute from storage. This shift, evident in organizations like Uber and Meta, introduces operational challenges including massive, read-heavy I/O traffic with potential throttling, as well as skewed and fragmented data access patterns. Addressing these challenges, this paper introduces the Alluxio local (edge) cache, a highly effective architectural optimization tailored for such environments. This embeddable cache, optimized for petabyte-scale data analytics, leverages local SSD resources to alleviate network I/O and API call pressures, significantly improving data transfer efficiency. Integrated with OLAP systems like Presto and storage services like HDFS, the Alluxio local cache has demonstrated its effectiveness in handling large-scale, enterprisegrade workloads over three years of deployment at Uber and Meta. We share insights and operational experiences in implementing these optimizations, providing valuable perspectives on managing modern, massive-scale OLAP workloads.

## 中文摘要

随着数据的指数式增长和用例的不断演进，PB 级 OLAP 数据平台越来越多地采用计算与存储解耦的模式。这一转变在 Uber 和 Meta 等组织中已十分明显，它带来了运维挑战，包括可能被限流的、海量且以读为主的 I/O 流量，以及倾斜且碎片化的数据访问模式。为应对这些挑战，本文提出 Alluxio 本地（边缘）缓存，一种为此类环境量身定制的高效架构优化。这种可嵌入的缓存针对 PB 级数据分析进行了优化，利用本地 SSD 资源来缓解网络 I/O 和 API 调用压力，显著提升数据传输效率。Alluxio 本地缓存与 Presto 等 OLAP 系统和 HDFS 等存储服务集成，在 Uber 和 Meta 三年多的部署中证明了其处理大规模、企业级负载的有效性。我们分享了在实施这些优化中的洞见和运维经验，为管理现代超大规模 OLAP 负载提供了有价值的视角。

## 英文关键词

OLAP ; local cache ; compute-storage decoupling ; SSD ; data caching

## 中文关键词

OLAP；本地缓存；存算解耦；SSD；数据缓存

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
