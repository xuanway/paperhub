---
title: "PeRF: Preemption-enabled RDMA Framework"
description: "ATC 2024 · Networks 1 · PeRF：启用抢占的 RDMA 框架"
tags:
  - "ATC2024"
  - "RDMA"
  - "multi-tenancy"
  - "performance isolation"
---

# PeRF: Preemption-enabled RDMA Framework

**中文标题：** PeRF：启用抢占的 RDMA 框架

**所属 Session：** [Networks 1](index.md) · [ATC 2024](../index.md)

**作者：** Sugi Lee, Mingyu Choi, Ikjun Yeom, Younghoon Kim

**来源：** ATC 2024，pp. 209–226；[官方页面](https://www.usenix.org/conference/atc24/presentation/lee)

## 英文摘要

Remote Direct Memory Access (RDMA) provides high throughput, low latency, and minimal CPU usage for data-intensive applications. However, RDMA was initially designed for single-tenant use, and its application in a multitenant cloud environment poses challenges in terms of performance isolation, security, and scalability. This paper proposes a Preemption-enabled RDMA Framework (PeRF), which offers software-based performance isolation for efficient multi-tenancy in RDMA. PeRF leverages a novel RNIC preemption mechanism to dynamically control RDMA resource utilization for each tenant, while ensuring that RNICs remain busy, thereby enabling work conservation. PeRF outperforms existing approaches by achieving flexible performance isolation without compromising RDMA's bare-metal performance.

## 中文摘要

远程直接内存访问（RDMA）为数据密集型应用提供了高吞吐、低延迟与极低 CPU 占用。然而，RDMA 最初是为单租户使用而设计的，其在多租户云环境中的应用在性能隔离、安全性与可扩展性方面带来挑战。本文提出一种启用抢占的 RDMA 框架（PeRF），它为 RDMA 中的高效多租户提供了基于软件的性能隔离。PeRF 利用一种新颖的 RNIC 抢占机制，动态控制每个租户对 RDMA 资源的利用率，同时确保 RNIC 保持忙碌，从而实现工作守恒（work conservation）。PeRF 在不牺牲 RDMA 裸金属性能的前提下实现了灵活的性能隔离，优于现有方法。

## 英文关键词

RDMA ; multi-tenancy ; performance isolation ; preemption ; RNIC

## 中文关键词

RDMA；多租户；性能隔离；抢占；RNIC

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
