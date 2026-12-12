---
title: "TIGA: Towards Efficient Near Data Processing in SmartNICs-based Disaggregated Memory Systems"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · TIGA：面向基于 SmartNIC 的内存解耦系统的高效近数据处理"
tags:
  - "DAC2024"
  - "Near-Data Processing"
  - "SmartNIC"
  - "Disaggregated Memory"
---

# TIGA: Towards Efficient Near Data Processing in SmartNICs-based Disaggregated Memory Systems

**中文标题：** TIGA：面向基于 SmartNIC 的内存解耦系统的高效近数据处理

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Zhuohui Duan, Zelin Yu, Haikun Liu, Xiaofei Liao, Hai Jin, Shijie Zheng, Sihan Wu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a120；[DOI](https://doi.org/10.1145/3649329.3656244)

## 英文摘要

Memory disaggregation, facilitated by Smart Network Interface Cards (SmartNICs), has emerged as a cost-effective approach for sharing memory resources in data centers. However, current SoCbased SmartNICs face several challenges for supporting near-data processing (NDP) in disaggregated memory (DM) systems effectively, such as inefficient resource allocation for SmartNICs employed in NDP, and the lack of collaboration between SmartNICs on data nodes and CPUs on compute nodes. To address these issues, we propose TIGA, an efficient NDP framework for SmartNICs-based disaggregated memory systems. We propose an adaptive resource allocator to fully utilize the SoC cores among NDP engines automatically, and a SmartNIC-CPU cooperative computing mechanism to schedule NDP tasks among CPUs and SmartNICs. We prototype TIGA with FPGAs and evaluate it with several typical workloads. Experimental results show that TIGA significantly improves the efficiency of NDP tasks in DM systems compared with state-of-the-art SmartNIC-based co-processing schemes.

## 中文摘要

由智能网卡（SmartNIC）推动的内存解耦已成为数据中心中共享内存资源的一种高性价比方法。然而，当前基于 SoC 的 SmartNIC 在解耦内存（DM）系统中有效支持近数据处理（NDP）方面面临若干挑战，例如用于 NDP 的 SmartNIC 资源分配效率低下，以及数据节点上的 SmartNIC 与计算节点上的 CPU 之间缺乏协同。为解决这些问题，我们提出 TIGA，一种面向基于 SmartNIC 的解耦内存系统的高效 NDP 框架。我们提出一种自适应资源分配器，以在 NDP 引擎之间自动充分利用 SoC 核，并提出一种 SmartNIC-CPU 协同计算机制，在 CPU 与 SmartNIC 之间调度 NDP 任务。我们以 FPGA 对 TIGA 进行了原型实现，并用若干典型工作负载进行评估。实验结果表明，与最先进的基于 SmartNIC 的协同处理方案相比，TIGA 显著提升了 DM 系统中 NDP 任务的效率。

## 英文关键词

Near-Data Processing ; SmartNIC ; Disaggregated Memory ; Adaptive Resource Allocation ; SmartNIC-CPU Cooperation

## 中文关键词

近数据处理；智能网卡；解耦内存；自适应资源分配；SmartNIC-CPU 协同

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
