---
title: "Towards Cost-Effective High-Throughput End Station Design for Time-Sensitive Networking (TSN)"
description: "DAC 2024 · Getting Real in Real-Time · 面向时间敏感网络（TSN）的低成本实时高吞吐终端站设计"
tags:
  - "DAC2024"
  - "Time-Sensitive Networking"
  - "End station design"
  - "DPDK"
---

# Towards Cost-Effective High-Throughput End Station Design for Time-Sensitive Networking (TSN)

**中文标题：** 面向时间敏感网络（TSN）的低成本实时高吞吐终端站设计

**所属 Session：** [Getting Real in Real-Time](index.md) · [DAC 2024](../index.md)

**作者：** Chuanyu Xue, Tianyu Zhang, Song Han

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a110；[DOI](https://doi.org/10.1145/3649329.3658260)

## 英文摘要

Time-Sensitive Networking (TSN) technology has been increasingly deployed in mission- and safety-critical industrial applications to achieve high throughput and deterministic communications. To provide stringent timing guarantee, TSN requires that network devices follow a predefined communication schedule for real-time end-to-end packet processing, involving both TSN bridges and end stations. Extensive efforts have been devoted on the TSN bridge design in the literature. Achieving TSN compatibility on the end stations (especially on COTS hardware), however is challenging due to their constrained resources. To fill this gap, this work presents a software-based open-source TSN end station design that i) enables ultra-low latency and nanosecond-level transmission accuracy based on DPDK, and ii) employs a novel multi-core scheduling framework to boost the throughput of real-time TSN traffic. Our proposed solution leverages existing COTS hardware and thus is more generic and costeffective compared to existing hardware-centric solutions. We validate our design by developing a prototype end station and incorporating it in a real-world TSN testbed. Our extensive experiments demonstrate the efficiency and effectiveness of our design compared with other state-of-the-art solutions.

## 中文摘要

时间敏感网络（TSN）技术正越来越多地部署于任务关键与安全关键的工业应用中，以实现高吞吐与确定性通信。为提供严格的时序保证，TSN 要求网络设备（包括 TSN 桥与终端站）遵循预定义的通信调度，以完成实时端到端的数据包处理。文献中已有大量工作致力于 TSN 桥的设计。然而，在终端站（尤其是商用现成 COTS 硬件）上实现 TSN 兼容性颇具挑战，因为其资源受限。为填补这一空白，本工作提出一种基于软件的开源 TSN 终端站设计，其 i）基于 DPDK 实现超低延迟与纳秒级发送精度，ii）采用一种新颖的多核调度框架以提升实时 TSN 流量的吞吐。我们的方案利用现有的 COTS 硬件，因此与现有以硬件为中心的方案相比更具通用性且成本更低。我们通过开发原型终端站并将其集成到真实 TSN 测试床中来验证设计。大量实验表明，与其他最先进方案相比，我们的设计具有高效性与有效性。

## 英文关键词

Time-Sensitive Networking ; End station design ; DPDK ; Multi-core scheduling ; COTS hardware

## 中文关键词

时间敏感网络（TSN）；终端站设计；DPDK；多核调度；商用现成（COTS）硬件

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
