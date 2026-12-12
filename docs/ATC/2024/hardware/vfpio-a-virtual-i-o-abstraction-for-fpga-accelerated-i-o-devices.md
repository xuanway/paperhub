---
title: "vFPIO: A Virtual I/O Abstraction for FPGA-accelerated I/O Devices"
description: "ATC 2024 · Hardware · vFPIO：面向 FPGA 加速 I/O 设备的虚拟 I/O 抽象"
tags:
  - "ATC2024"
  - "virtual I/O abstraction"
  - "FPGA-accelerated I/O devices"
  - "design portability"
---

# vFPIO: A Virtual I/O Abstraction for FPGA-accelerated I/O Devices

**中文标题：** vFPIO：面向 FPGA 加速 I/O 设备的虚拟 I/O 抽象

**所属 Session：** [Hardware](index.md) · [ATC 2024](../index.md)

**作者：** Jiyang Chen, Harshavardhan Unnibhavi, Atsushi Koshiba, Pramod Bhatotia

**来源：** ATC 2024，pp. 1167–1184；[官方页面](https://www.usenix.org/conference/atc24/presentation/chen-jiyang)

## 英文摘要

Modern cloud systems have adopted a variety of FPGAaccelerated I/O devices, such as SmartNICs and computational storage, while they face programmability and portability challenges. Existing FPGA frameworks either directly expose device-specific I/O interfaces to user logic or offer virtualized I/Os limited to a single device type. The lack of I/O abstraction imposes high engineering costs, less design portability, and even unexpected throughput degradation. We introduce vFPIO, an FPGA-based I/O acceleration framework that brings better programmability and design portability. vFPIO extends modern FPGA OSes to expose virtual I/O ports to user logic, which abstracts devicedependent I/O specifications and makes the user logic design platform-agnostic. The connectivity between virtual and physical I/O ports can be easily configured by host applications using POSIX-like file APIs. vFPIO also offers a preemptive I/O transaction scheduler that alleviates the I/O throughput degradation caused by concurrent I/O requests from multiple accelerators in a multi-tenant environment. We implement a prototype of the vFPIO framework on x86 servers equipped with AMD Xilinx Alveo U280 cards and support four different I/O interfaces: PCIe, DRAM, HBM, and network. Our evaluation highlights that vFPIO incurs negligible performance overheads compared to Coyote, one of the latest FPGA OSes, while preserving the maximum I/O throughput for high-priority tasks even under resource contention.

## 中文摘要

现代云系统已采用多种 FPGA 加速的 I/O 设备，例如 SmartNIC 与计算存储，但它们面临可编程性与可移植性挑战。现有的 FPGA 框架要么向用户逻辑直接暴露设备相关的 I/O 接口，要么提供的虚拟化 I/O 仅限单一设备类型。缺乏 I/O 抽象带来了高昂的工程成本、较差的设计可移植性，甚至意外的吞吐下降。我们提出 vFPIO，一个基于 FPGA 的 I/O 加速框架，带来更好的可编程性与设计可移植性。vFPIO 扩展现代 FPGA 操作系统，向用户逻辑暴露虚拟 I/O 端口，从而抽象掉依赖设备的 I/O 规格，使用户逻辑设计平台无关。虚拟 I/O 端口与物理 I/O 端口之间的连接可由主机应用通过类 POSIX 的文件 API 轻松配置。vFPIO 还提供一个抢占式 I/O 事务调度器，缓解多租户环境中多个加速器并发 I/O 请求所引起的 I/O 吞吐下降。我们在配备 AMD Xilinx Alveo U280 卡的 x86 服务器上实现了 vFPIO 框架原型，并支持四种不同的 I/O 接口：PCIe、DRAM、HBM 与网络。我们的评估表明，与最新的 FPGA 操作系统之一 Coyote 相比，vFPIO 引入的性能开销可忽略不计，同时即使在资源争用的情况下也能为高优先级任务保持最大 I/O 吞吐。

## 英文关键词

virtual I/O abstraction ; FPGA-accelerated I/O devices ; design portability ; preemptive I/O transaction scheduler ; multi-tenant environment

## 中文关键词

虚拟 I/O 抽象；FPGA 加速 I/O 设备；设计可移植性；抢占式 I/O 事务调度器；多租户环境

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
