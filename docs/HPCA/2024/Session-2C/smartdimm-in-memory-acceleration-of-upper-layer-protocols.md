---
title: "SmartDIMM: In-Memory Acceleration of Upper Layer Protocols"
description: "HPCA 2024 · Near Memory Processing"
tags:
  - "HPCA2024"
  - "Near Memory Processing"
---

# SmartDIMM: In-Memory Acceleration of Upper Layer Protocols

**作者：** Neel Patel, Amin Mamandipoor, Mohammad Nouri, Mohammad Alian（University of Kansas）

**会议：** HPCA 2024，pp. 312–329；[DOI](https://doi.org/10.1109/HPCA57654.2024.00032)

---

## 中文标题

SmartDIMM：上层协议的存内加速

## 英文摘要

There has been significant focus on offloading upper-layer network protocols (ULPs) to accelerators located on CPUs and SmartNICs. However, restricting accelerator placement to these locations limits both the variety of ULPs that can be accelerated and the overall performance. In particular, it overlooks the opportunity to accelerate ULPs running atop a stateful transport protocol in the face of high cache contention. That is, at high network rates, the frequent DRAM accesses and SmartNIC-CPU synchronizations outweigh the benefits of hardware acceleration. This work introduces SmartDIMM, which unlocks the opportunity for accelerating ULPs running atop stateful transport protocols that primarily operate on data stored in DRAM. We prototyped SmartDIMM using Samsung's AxDIMM and implemented end-to-end offloading of (de/en)cryption and (de)compression—two ULPs widely employed in datacenters. We then compared the performance of SmartDIMM with accelerator placements on the CPU, SmartNIC, and PCIe cards. Our results demonstrate that ULP offloading on SmartDIMM outperforms CPU, SmartNIC and PCIe-based offload configurations. In comparison to a server executing (de/en)cryption and (de)compression on the CPU, SmartDIMM achieves 21.0% to 10.28× higher requests per second and 36.3% to 88.9% lower memory bandwidth utilization.

## 中文摘要

将上层网络协议（upper-layer network protocol，ULP）卸载到位于 CPU 与 SmartNIC 上的加速器曾受到广泛关注。然而，把加速器位置限制在这些位置，既限制了可加速的 ULP 种类，也限制了整体性能。尤其忽略了在缓存高争用的情况下加速运行于有状态传输协议之上的 ULP 的机会——也就是说，在网络速率很高时，频繁的 DRAM 访问与 SmartNIC-CPU 同步会抵消硬件加速带来的收益。本工作提出 SmartDIMM，为加速运行于有状态传输协议之上、主要处理存储在 DRAM 中数据的 ULP 创造了机会。我们使用三星的 AxDIMM 构建了 SmartDIMM 原型，并实现了（解/加）密与（解）压缩——两类在数据中心广泛使用的 ULP——的端到端卸载。随后我们将 SmartDIMM 的性能与部署在 CPU、SmartNIC 及 PCIe 卡上的加速器方案进行比较。结果表明，在 SmartDIMM 上卸载 ULP 优于 CPU、SmartNIC 与基于 PCIe 的卸载配置。与在 CPU 上执行（解/加）密与（解）压缩的服务器相比，SmartDIMM 的每秒请求数高出 21.0% 至 10.28×，内存带宽利用率低出 36.3% 至 88.9%。

## 英文关键词

Processing near-memory; Datacenter-scale systems and architectures; End-host Networking

## 中文关键词

近存处理；数据中心规模系统与架构；端主机网络

[返回 Session 2C](index.md) · [HPCA 2024 主页](../index.md)
