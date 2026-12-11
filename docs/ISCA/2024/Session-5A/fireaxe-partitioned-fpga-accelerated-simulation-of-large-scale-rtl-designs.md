---
title: "FireAxe: Partitioned FPGA-Accelerated Simulation of Large-Scale RTL Designs"
description: "ISCA 2024 · Session 5A · FireAxe：大规模 RTL 设计的划分式 FPGA 加速仿真"
tags:
  - "ISCA2024"
  - "computer simulation"
  - "RTL simulation"
  - "FPGAs"
---

# FireAxe: Partitioned FPGA-Accelerated Simulation of Large-Scale RTL Designs

**中文标题：** FireAxe：大规模 RTL 设计的划分式 FPGA 加速仿真

**所属 Session：** [Session 5A](index.md) · [ISCA 2024](../index.md)

**作者：** Joonho Whangbo, Edwin Lim, Chengyi Lux Zhang, Kevin Anderson, Abraham Gonzalez, Raghav Gupta, Nivedha Krishnakumar, Sagar Karandikar, Borivoje Nikolic, Yakun Sophia Shao, Krste Asanovic

**来源：** ISCA 2024，pp. 501–515；[DOI](https://doi.org/10.1109/ISCA59077.2024.00044)

## 英文摘要

Pre-silicon validation and end-to-end system evaluation are integral parts of hardware development as they provide architects with insights about the complex interactions between various hardware components, system software, and application code. Although this process can be accelerated using FPGAs as a simulation host, existing platforms fall short when the resource requirements of a custom hardware design exceed a single FPGA. We present FireAxe, an open-source FPGA-accelerated RTL simulation platform that supports push-button user-guided partitioning across multiple FPGAs, using a compiler called FireRipper. Given a partition point, FireRipper automatically maps a monolithic RTL design onto multiple FPGAs while providing hardware designers quick feedback about the partition interface and expected simulation performance. Furthermore, FireRipper enables users to choose between an exact-mode which provides cycle-exact results with RTL-level fidelity, or a fast-mode that improves simulation rate while sacrificing fidelity only at the partition boundary. Built on FireSim, FireAxe preserves the ability to elastically scale simulations from on-premises FPGAs to cloud FPGAs. For example, pulling out a core from a system-on-chip (SoC) onto a separate FPGA, we achieve simulation rates of 1.6 MHz using on-premises FPGAs connected by direct-attach cables and 1 MHz on AWS F1 FPGAs using peer-to-peer PCIe. To show FireAxe's ability to enable pre-silicon performance validation at unprecedented scale, we show several case studies. First, we replicate full-stack system-level effects such as latency spikes from garbage collection in a Golang application on an SoC containing 4 out-of-order (OoO) cores. We also boot Linux on, to our knowledge, the largest OoO core ever cycle-exactly simulated in academia. Lastly, we simulate a system-on-chip containing 24 OoO cores mapped onto five datacenter-class FPGAs. We discover an RTL bug when trying to run Linux user-space applications that did not appear with less substantial software stacks. This was discovered in less than 2 hours using FireAxe and would have taken weeks in a commercial software RTL simulator.

## 中文摘要

流片前验证与端到端系统评估是硬件开发中不可或缺的组成部分，因为它们为体系结构设计者提供关于各类硬件组件、系统软件与应用代码之间复杂交互的洞察。虽然该过程可以利用 FPGA 作为仿真宿主来加速，但当定制硬件设计的资源需求超过单块 FPGA 时，现有平台便捉襟见肘。我们提出 FireAxe，一个开源的 FPGA 加速 RTL 仿真平台，它借助一个名为 FireRipper 的编译器支持跨多块 FPGA 的“一键式”用户引导划分（partitioning）。给定一个划分点后，FireRipper 能自动将单体的 RTL 设计映射到多块 FPGA 上，同时向硬件设计者快速反馈划分接口与预期的仿真性能。此外，FireRipper 允许用户在精确模式（exact-mode，提供具有 RTL 级保真度的周期精确结果）与快速模式（fast-mode，提升仿真速率，但仅在划分边界处牺牲保真度）之间进行选择。FireAxe 构建于 FireSim 之上，保留了将仿真从本地（on-premises）FPGA 弹性扩展至云端 FPGA 的能力。例如，将片上系统（SoC）中的一个核抽出到单独的 FPGA 上，在使用直连电缆连接的本地 FPGA 时我们达到 1.6 MHz 的仿真速率，在使用点对点 PCIe 的 AWS F1 FPGA 上则达到 1 MHz。为展示 FireAxe 在前所未有的规模上实现流片前性能验证的能力，我们给出了若干案例研究。首先，我们在一个包含 4 个乱序（out-of-order, OoO）核的 SoC 上复现了全栈系统级效应，例如 Golang 应用中垃圾回收（garbage collection）导致的延迟尖峰。我们还在据我们所知学术界有史以来以周期精确方式仿真的最大乱序核上启动了 Linux。最后，我们仿真了一个包含 24 个乱序核、映射到五块数据中心级 FPGA 上的片上系统。在尝试运行 Linux 用户态应用时，我们发现了一个 RTL 缺陷，而该缺陷在软件栈规模较小时并未出现。该缺陷使用 FireAxe 在不到 2 小时内即被发现，而若使用商用软件 RTL 仿真器则需数周。

## 英文关键词

computer simulation; RTL simulation; FPGAs; performance analysis; computer architecture; scalability

## 中文关键词

计算机仿真；RTL 仿真；FPGA；性能分析；计算机体系结构；可扩展性

[返回 Session 5A](index.md) · [ISCA 2024 主页](../index.md)
