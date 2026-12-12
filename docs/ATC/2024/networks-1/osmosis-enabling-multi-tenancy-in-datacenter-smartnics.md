---
title: "OSMOSIS: Enabling Multi-Tenancy in Datacenter SmartNICs"
description: "ATC 2024 · Networks 1 · OSMOSIS：在数据中心 SmartNIC 中实现多租户"
tags:
  - "ATC2024"
  - "SmartNIC"
  - "multi-tenancy"
  - "resource multiplexing"
---

# OSMOSIS: Enabling Multi-Tenancy in Datacenter SmartNICs

**中文标题：** OSMOSIS：在数据中心 SmartNIC 中实现多租户

**所属 Session：** [Networks 1](index.md) · [ATC 2024](../index.md)

**作者：** Mikhail Khalilov, Marcin Chrapek, Siyuan Shen, Alessandro Vezzu, Thomas Benz, Salvatore Di Girolamo, Timo Schneider, Daniele De Sensi, Luca Benini, Torsten Hoefler

**来源：** ATC 2024，pp. 247–264；[官方页面](https://www.usenix.org/conference/atc24/presentation/khalilov)

## 英文摘要

Multi-tenancy is essential for unleashing SmartNIC's potential in datacenters. Our systematic analysis in this work shows that existing on-path SmartNICs have resource multiplexing limitations. For example, existing solutions lack multi-tenancy capabilities such as performance isolation and QoS provisioning for compute and IO resources. Compared to standard NIC data paths with a well-defined set of offloaded functions, unpredictable execution times of SmartNIC kernels make conventional approaches for multi-tenancy and QoS insufficient. We fill this gap with OSMOSIS, a SmartNICs resource manager co-design. OSMOSIS extends existing OS mechanisms to enable dynamic hardware resource multiplexing of the on-path packet processing data plane. We integrate OSMOSIS within an open-source RISC-V-based 400Gbit/s SmartNIC. Our performance results demonstrate that OSMOSIS fully supports multi-tenancy and enables broader adoption of SmartNICs in datacenters with low overhead. Network Host Egress NIC send PUs compute DMA read/write packets Deterministic work Conventional NIC path sNIC path Non deterministic work data path dictable sNIC kernel execution.

## 中文摘要

多租户是释放 SmartNIC 在数据中心潜力的关键。本文的系统性分析表明，现有的在路径（on-path）SmartNIC 存在资源多路复用的局限。例如，现有方案缺乏针对计算与 IO 资源的多租户能力，如性能隔离与 QoS 保障。与具有明确定义的卸载功能集合的标准网卡数据路径相比，SmartNIC 内核不可预测的执行时间使常规的多租户与 QoS 方法力有不逮。为填补这一空白，我们提出 OSMOSIS，一种 SmartNIC 资源管理器协同设计。OSMOSIS 扩展了现有操作系统机制，以支持对在路径数据包处理数据平面的动态硬件资源多路复用。我们将 OSMOSIS 集成到一个开源、基于 RISC-V 的 400Gbit/s SmartNIC 中。性能结果表明，OSMOSIS 完整支持多租户，并以较低开销使 SmartNIC 在数据中心得到更广泛的采用。网络—主机—出口 NIC 的发送处理单元（PU）计算、DMA 读/写数据包；确定性工作、传统 NIC 数据路径、sNIC 数据路径、非确定性工作、可预测的 sNIC 内核执行。

## 英文关键词

SmartNIC ; multi-tenancy ; resource multiplexing ; QoS ; RISC-V

## 中文关键词

SmartNIC；多租户；资源多路复用；QoS；RISC-V

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
