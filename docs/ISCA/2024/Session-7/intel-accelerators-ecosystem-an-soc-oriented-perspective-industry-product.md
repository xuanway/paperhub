---
title: "Intel Accelerators Ecosystem: An SoC-Oriented Perspective : Industry Product"
description: "ISCA 2024 · Session 7 · Intel 加速器生态系统：面向 SoC 的视角（工业产品）"
tags:
  - "ISCA2024"
  - "accelerators"
  - "Xeon"
  - "SoC"
---

# Intel Accelerators Ecosystem: An SoC-Oriented Perspective : Industry Product

**中文标题：** Intel 加速器生态系统：面向 SoC 的视角（工业产品）

**所属 Session：** [Session 7](index.md) · [ISCA 2024](../index.md)

**作者：** Yifan Yuan, Ren Wang, Narayan Ranganathan, Nikhil Rao, Sanjay Kumar, Philip Lantz, Vivekananthan Sanjeepan, Jorge Cabrera, Atul Kwatra, Rajesh Sankaran, Ipoom Jeong, Nam Sung Kim

**来源：** ISCA 2024，pp. 848–862；[DOI](https://doi.org/10.1109/ISCA59077.2024.00066)

## 英文摘要

A growing demand for hyperscale services has compelled hyperscalers to deploy more compute resources at an unprecedented pace, further accelerated by the demise of Dennard scaling. Meanwhile, a considerable portion of the compute resources are consumed to execute common functions present across the hyperscale services, i.e., datacenter taxes. These challenges motivated many to explore specialized accelerators for these functions. Leading such a technology trend, Intel has integrated diverse on-chip accelerators into its recent flagship datacenter CPU products. Furthermore, to support the easy and efficient use of these accelerators for successful deployment in production hyperscale services, Intel has developed a hardware/software ecosystem. In this paper, we first focus on Intel's holistic efforts to build the hardware/software ecosystem, presenting key SoC-level features that facilitate efficient CPU-accelerator interaction, effortless programming and use, and scalable accelerator sharing and virtualization. Next, we delve into the functions, microarchitectures, and software stacks of three new on-chip accelerators: Data Streaming Accelerator (DSA), In-memory Analytics Accelerator (IAA), and Dynamic Load Balancer (DLB). Lastly, we demonstrate that Intel's on-chip accelerators can not only significantly reduce the datacenter taxes but also accelerate data-intensive applications essential for hyperscale services, with little effort to use the accelerators.

## 中文摘要

对超大规模（hyperscale）服务日益增长的需求，已迫使超大规模服务商（hyperscaler）以前所未有的速度部署更多的计算资源，而 Dennard 缩放（Dennard scaling）的终结进一步加速了这一趋势。与此同时，相当一部分计算资源被消耗于执行各类超大规模服务中所共有的通用功能，即所谓“数据中心税”（datacenter tax）。这些挑战促使许多人为这类功能探索专用加速器。作为这一技术趋势的引领者，Intel 已将多种多样的片上加速器集成到其近期的旗舰级数据中心 CPU 产品中。此外，为了支持这些加速器简便而高效地使用、从而在生产环境的超大规模服务中成功部署，Intel 构建了一整套硬件/软件生态系统。在本文中，我们首先聚焦于 Intel 在构建该硬件/软件生态系统方面所做的整体性努力，介绍若干关键的 SoC 级特性，这些特性有助于实现高效的 CPU 与加速器之间的交互、无需费力即可完成的编程与使用，以及可扩展的加速器共享与虚拟化。接下来，我们深入探讨三款新型片上加速器的功能、微架构与软件栈：数据流加速器（Data Streaming Accelerator，DSA）、内存内分析加速器（In-memory Analytics Accelerator，IAA）和动态负载均衡器（Dynamic Load Balancer，DLB）。最后，我们证明 Intel 的片上加速器不仅能够显著降低数据中心税，还能加速超大规模服务所必需的数据密集型应用，而使用这些加速器只需花费极少的精力。

## 英文关键词

accelerators; Xeon; SoC; datacenter tax; shared virtual memory; SIOV; DSA; IAA; DLB; QAT

## 中文关键词

加速器；Xeon；SoC；数据中心税；共享虚拟内存；SIOV；DSA；IAA；DLB；QAT

[返回 Session 7](index.md) · [ISCA 2024 主页](../index.md)
