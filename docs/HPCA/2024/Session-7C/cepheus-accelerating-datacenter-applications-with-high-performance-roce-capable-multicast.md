---
title: "Cepheus: Accelerating Datacenter Applications with High-Performance RoCE-Capable Multicast"
description: "HPCA 2024 · Datacenter & Networks"
tags:
  - "HPCA2024"
  - "Datacenter & Networks"
---

# Cepheus: Accelerating Datacenter Applications with High-Performance RoCE-Capable Multicast

**作者：** Wenxue Li, Zilong Wang, Chaoliang Zeng（iSING Lab, Hong Kong University of Science and Technology）；Junyi Zhang（Huawei / University of Science and Technology of China）；Yufei Liu, Gaoxiong Zeng, Pengpeng Zhou, Qiaoling Wang（Huawei）；Kai Chen（iSING Lab, HKUST / University of Science and Technology of China）

**会议：** HPCA 2024，pp. 908–921；[DOI](https://doi.org/10.1109/HPCA57654.2024.00074)

---

## 中文标题

Cepheus：以高性能支持 RoCE 的多播加速数据中心应用

## 英文摘要

Modern datacenter applications widely exhibit multicast communication patterns. Meanwhile, RDMA is emerging as the de-facto networking architecture to meet the stringent performance requirement of applications. However, existing multicast approaches fail to efficiently collaborate multicast with commodity RDMA transport, either causing inefficient multicast traffic transmission or being trapped in the insufficient end-host transport protocol. In this paper, we propose Cepheus, which delivers performance gains from both multicast (i.e., traffic reduction and transmission hop minimization) and RDMA transport (i.e., ultra-low latency, high throughput and low CPU overhead). Cepheus reuses RoCE as its transport layer and provides a RoCE-capable multicast primitive via in-network assistance. At its core, Cepheus builds on and goes beyond the native multicast architecture by exploiting more switch functionalities to tackle the incompatibilities between multicast flow structure and RoCE processing logic. We prototype Cepheus on an FPGA board, as a building block attached to an Ethernet switch. Extensive experiments demonstrate Cepheus inter-operates with commodity RoCE protocol and outperforms existing RDMA multicast schemes, e.g., 5.2× faster multicast communication and 2.7× higher replication throughput for distributed storage.

## 中文摘要

现代数据中心应用广泛呈现出多播通信模式。同时，RDMA 正成为满足应用严苛性能要求的事实网络架构。然而，现有多播方案无法高效地与商用 RDMA 传输协同：或导致多播流量传输低效，或受限于端主机传输协议的不足。本文提出 Cepheus，它同时从多播（流量削减与传输跳数最小化）与 RDMA 传输（超低时延、高吞吐与低 CPU 开销）两方面获得性能收益。Cepheus 复用 RoCE 作为其传输层，并通过网内协助提供支持 RoCE 的多播原语。其核心在于：Cepheus 在原生多播架构基础上进一步利用更多交换机功能，以化解多播流结构与 RoCE 处理逻辑之间的不兼容。我们在 FPGA 板上实现了 Cepheus 原型，作为挂接在以太网交换机上的构建模块。大量实验表明，Cepheus 可与商用 RoCE 协议互通，并优于现有 RDMA 多播方案——例如多播通信快 5.2×，分布式存储的复制吞吐高 2.7×。

## 英文关键词

RDMA; RoCE; Multicast

## 中文关键词

RDMA；RoCE；多播

[返回 Session 7C](index.md) · [HPCA 2024 主页](../index.md)
