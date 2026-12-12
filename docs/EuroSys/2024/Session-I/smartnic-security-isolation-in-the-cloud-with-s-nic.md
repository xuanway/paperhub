---
title: "SmartNIC Security Isolation in the Cloud with S-NIC"
description: "EuroSys 2024 · Session I · 使用 S-NIC 在云中实现智能网卡的安全隔离"
tags:
  - "EuroSys2024"
  - "Trusted execution environment"
  - "Network functions"
  - "Smart NICs"
---

# SmartNIC Security Isolation in the Cloud with S-NIC

**中文标题：** 使用 S-NIC 在云中实现智能网卡的安全隔离

**所属 Session：** [Session I](index.md) · [EuroSys 2024](../index.md)

**作者：** Yang Zhou, Mark Wilkening, James Mickens, Minlan Yu（Harvard University）

**来源：** EuroSys 2024，pp. 851–869；[DOI](https://doi.org/10.1145/3627703.3650071)

## 英文摘要

Modern smart NICs provide little isolation between the network functions belonging to different tenants. These NICs also donot protect network functions from the datacenter provided management OS which runs on the smart NIC. We describe concrete attacks which allow a network function's state to leak to (or be modified by) another network function or the management OS. We then introduce S-NIC, a new hardware design for smart NICs that provides strong isolation guarantees. S-NIC pervasively virtualizes hardware accelerators, enforces single-owner semantics for each line in on-NIC cache and RAM, and provides dedicated bus bandwidth for each network function. Using this design, we eliminate side channels involving shared hardware state, and give each network function the illusion of having a private smart NIC. We show how these virtual NICs can be integrated with preexisting datacenter technologies for virtual LANs and trusted host-level computations like SGX enclaves. The overall result is that S-NIC enables strongly-isolated, NIC-accelerated data-center applications; in these applications, network functions and host-level code receive hardware-guaranteed isolation from other applications and the datacenter provider.

## 中文摘要

现代智能网卡（smart NIC）对不同租户所属的网络功能之间几乎没有提供隔离。这些网卡也没有保护网络功能免受运行在其上的、由数据中心提供的管理操作系统的侵害。我们描述了具体的攻击方式，这些攻击可以使一个网络功能的状态泄露给另一个网络功能或管理操作系统（或被其修改）。随后我们介绍了 S-NIC，一种为智能网卡设计的新硬件架构，它提供强隔离保证。S-NIC 对硬件加速器进行全面的虚拟化，对网卡上缓存和 RAM 的每一行强制实施单属主语义，并为每个网络功能提供专用的总线带宽。使用这一设计，我们消除了涉及共享硬件状态的侧信道，并使每个网络功能获得拥有私有智能网卡的感觉。我们展示了这些虚拟网卡如何与既有的用于虚拟 LAN 和诸如 SGX enclave 这样的可信主机级计算的数据中心技术集成。总体结果是，S-NIC 使强隔离的、由网卡加速的数据中心应用成为可能；在这些应用中，网络功能和主机级代码获得由硬件保证的、与其他应用以及数据中心提供商之间的隔离。

## 英文关键词

Trusted execution environment; Network functions; Smart NICs

## 中文关键词

可信执行环境；网络功能；智能网卡

[返回 Session I](index.md) · [EuroSys 2024 主页](../index.md)
