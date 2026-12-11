---
title: "Beehive: A Flexible Network Stack for Direct-Attached Accelerators"
description: "MICRO 2024 · Session 3C · Beehive：面向直连加速器的灵活网络栈"
tags:
  - "MICRO2024"
  - "Hardware Acceleration"
  - "Networking"
  - "FPGA"
---

# Beehive: A Flexible Network Stack for Direct-Attached Accelerators

**中文标题：** Beehive：面向直连加速器的灵活网络栈

**所属 Session：** [Session 3C](index.md) · [MICRO 2024](../index.md)

**作者：** Katie Lim, Matthew Giordano, Theano Stavrinos, Irene Zhang, Jacob Nelson, Baris Kasikci, Thomas Anderson

**来源：** MICRO 2024，pp. 393–408；[DOI](https://doi.org/10.1109/MICRO61859.2024.00037)

## 英文摘要

Direct-attached accelerators, where application accelerators are directly connected to the datacenter network via a hardware network stack, offer substantial benefits in terms of reduced latency, CPU overhead, and energy use. However, a key challenge is that modern datacenter network stacks are complex, with interleaved protocol layers, network management functions, and virtualization support. To operators, network feature agility, diagnostics, and manageability are often considered just as important as raw performance. By contrast, existing hardware network stacks only support basic protocols and are often difficult to extend since they use fixed processing pipelines. We propose Beehive, a new, open-source FPGA network stack for direct-attached accelerators designed to enable flexible and adaptive construction of complex network functionality in hardware. Application and network protocol elements are modularized as tiles over a network-on-chip substrate. Elements can be added or scaled up/down to match workload characteristics with minimal effort or changes to other elements. Flexible diagnostics and control are integral, with tooling to ensure deadlock safety. Our implementation interoperates with standard Linux TCP and UDP clients, with a 4x improvement in end-to-end RPC tail latency for Linux UDP clients versus a CPU-attached accelerator. Beehive is available at https://github.com/beehive-fpga/beehive.

## 中文摘要

直连加速器通过硬件网络栈将应用加速器直接接入数据中心网络，在降低时延、减少 CPU 开销与能耗方面带来显著收益。然而，一项关键挑战在于现代数据中心网络栈十分复杂，包含交错的协议层、网络管理功能与虚拟化支持。对运维人员而言，网络特性的敏捷性、诊断能力与可管理性往往与原始性能同样重要。相比之下，现有硬件网络栈仅支持基础协议，且由于采用固定的处理流水线而难以扩展。我们提出 Beehive，一种面向直连加速器的新型开源 FPGA 网络栈，旨在支持在硬件中灵活、自适应地构建复杂网络功能。应用与网络协议要素被模块化为网络片上基板之上的“瓦片”（tiles）。要素可按工作负载特征以极小代价增加或横向扩展/收缩，而几乎无需改动其他要素。灵活的诊断与控制是内建能力，并提供确保无死锁的工具。我们的实现可与标准 Linux TCP 与 UDP 客户端互通，对 Linux UDP 客户端而言，相比 CPU 挂接加速器将端到端 RPC 尾时延改善 4 倍。Beehive 已在 https://github.com/beehive-fpga/beehive 开放。

## 英文关键词

hardware acceleration; networking; network stack; FPGA

## 中文关键词

硬件加速；网络；网络栈；FPGA

## 代码与研究制品

- 代码仓库：[https://github.com/beehive-fpga/beehive](https://github.com/beehive-fpga/beehive)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13308868](https://doi.org/10.5281/zenodo.13308868)（BSD 3-Clause 许可）

以上入口来自论文正文或 Artifact 附录。

[返回 Session 3C](index.md) · [MICRO 2024 主页](../index.md)
