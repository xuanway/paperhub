---
title: "HD-IOV: SW-HW Co-designed I/O Virtualization with Scalability and Flexibility for Hyper-Density Cloud"
description: "EuroSys 2024 · Session I · HD-IOV：面向超高密度云的兼具可扩展性与灵活性的软硬件协同设计 I/O 虚拟化"
tags:
  - "EuroSys2024"
  - "Cloud Computing"
  - "I/O Virtualization"
  - "PASID"
---

# HD-IOV: SW-HW Co-designed I/O Virtualization with Scalability and Flexibility for Hyper-Density Cloud

**中文标题：** HD-IOV：面向超高密度云的兼具可扩展性与灵活性的软硬件协同设计 I/O 虚拟化

**所属 Session：** [Session I](index.md) · [EuroSys 2024](../index.md)

**作者：** Zongpu Zhang, Jiangtao Chen, Banghao Ying（Shanghai Jiao Tong University）；Yahui Cao, Lingyu Liu（Intel Asia-Pacific R&D Ltd）；Jian Li（Shanghai Jiao Tong University）；Xin Zeng, Junyuan Wang, Weigang Li（Intel Asia-Pacific R&D Ltd）；Haibing Guan（Shanghai Jiao Tong University）

**来源：** EuroSys 2024，pp. 834–850；[DOI](https://doi.org/10.1145/3627703.3629557)

## 英文摘要

As the resource density of cloud servers increases, cloud providers deploy hundreds of VMs concurrently on a single server, requiring a high-performance, scalable, flexible and high-density I/O virtualization method. Hardware assisted virtualization such as device pass-through with SR-IOV can achieve near-native performance, however, at the expense of flexibility and a limited device count. Traditional software based I/O virtualization systems tend to dedicate additional computing cores for higher performance, but suffer from critical scalability problems especially in high-density cloud. In this paper, the proposed Hyper-Density I/O virtualization (HD-IOV) system tries to achieve pass-through level performance without scalability and flexibility limitations in previous works. HD-IOV is a software-hardware co-designed I/O virtualization solution. The core insight of HD-IOV is to decouple virtualization and resource management logic from hardware devices to software, reducing device complexity and enabling more flexible hardware resource management. DMA transactions and interrupts are sent directly to guest VMs without VM exits. Isolation is achieved by leveraging an existing PCIe feature, allowing IOMMU to enforce queue pair level isolation. Extensive experiments show that HD-IOV achieves similar performance as SR-IOV for both network and accelerator devices. Furthermore, HD-IOV supports maximally 2.96x higher device count with 2.9x faster median device initial ization time, which is critical for emerging container and lightweight VM systems.

## 中文摘要

随着云服务器资源密度的提升，云服务提供商在单台服务器上并发部署数百台虚拟机（VM），这要求一种高性能、可扩展、灵活且高密度的 I/O 虚拟化方法。诸如 SR-IOV 设备直通之类的硬件辅助虚拟化可以实现接近原生的性能，但代价是灵活性和有限的设备数量。传统的基于软件的 I/O 虚拟化系统往往为获得更高性能而专用额外的计算核心，但在高密度云环境中面临严重的可扩展性问题。在本文中，所提出的超高密度 I/O 虚拟化（HD-IOV）系统试图在不受此前工作中可扩展性与灵活性限制的前提下达到直通级别的性能。HD-IOV 是一种软硬件协同设计的 I/O 虚拟化方案。HD-IOV 的核心洞见在于将虚拟化与资源管理逻辑从硬件设备解耦到软件之中，从而降低设备复杂度并实现更灵活的硬件资源管理。DMA 事务和中断直接发送给客户机 VM，而无需 VM 退出。隔离通过利用现有的 PCIe 特性来实现，使 IOMMU 能够实施队列对级别的隔离。大量实验表明，对于网络设备和加速器设备，HD-IOV 都能达到与 SR-IOV 相似的性能。此外，HD-IOV 最多支持高出 2.96× 的设备数量，设备初始化时间的中位数快 2.9×，这对新兴的容器和轻量级 VM 系统至关重要。

## 英文关键词

Cloud Computing; I/O Virtualization; PASID; Intel QAT

## 中文关键词

云计算；I/O 虚拟化；PASID；Intel QAT

[返回 Session I](index.md) · [EuroSys 2024 主页](../index.md)
