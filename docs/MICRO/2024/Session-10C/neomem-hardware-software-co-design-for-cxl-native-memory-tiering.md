---
title: "NeoMem: Hardware/Software Co-Design for CXL-Native Memory Tiering"
description: "MICRO 2024 · Session 10C · NeoMem：面向 CXL 原生内存分层的软硬件协同设计"
tags:
  - "MICRO2024"
  - "CXL"
  - "Memory Tiering"
  - "Hardware/Software Co-Design"
---

# NeoMem: Hardware/Software Co-Design for CXL-Native Memory Tiering

**中文标题：** NeoMem：面向 CXL 原生内存分层的软硬件协同设计

**所属 Session：** [Session 10C](index.md) · [MICRO 2024](../index.md)

**作者：** Zhe Zhou, Yiqi Chen, Tao Zhang, Yang Wang, Ran Shu, Shuotao Xu, Peng Cheng, Lei Qu, Yongqiang Xiong, Jie Zhang, Guangyu Sun

**来源：** MICRO 2024，pp. 1518–1531；[DOI](https://doi.org/10.1109/MICRO61859.2024.00111)

## 英文摘要

The Compute Express Link (CXL) interconnect makes it feasible to integrate diverse types of memory into servers via its byte-addressable SerDes links. Considering the various access latency, harnessing the full potential of CXL-based heterogeneous memory systems requires efficient memory tiering. However, prior work can hardly make a fundamental progress owing to low-resolution and high-overhead memory access profiling techniques. To address this critical challenge, we propose a novel memory tiering solution called NeoMem, which features a hardware/software co-design. NeoMem offloads memory profiling functions to CXL device-side controllers, integrating a dedicated hardware unit called NeoProf. NeoProf readily monitors memory accesses and provides the OS with crucial page hotness statistics and other useful system state information. On the OS kernel side, we design a revamped memory-tiering strategy, enabling accurate and timely hot page promotion based on NeoProf statistics. We implement NeoMem on a real FPGA-based CXL memory platform and Linux kernel v6.3. Comprehensive evaluations demonstrate that NeoMem achieves 32%~67% geomean speedup over several existing memory tiering solutions.

## 中文摘要

计算快速链路（CXL）互连借助其字节可寻址的 SerDes 链路，使在服务器中集成多种类型内存成为可能。考虑到各异的访问时延，要充分发挥基于 CXL 的异构内存系统的潜力，就需要高效的内存分层。然而，受限于低分辨率、高开销的访存剖析技术，此前工作难以取得根本性进展。为应对这一关键挑战，我们提出一种名为 NeoMem 的新颖内存分层方案，其特点是软硬件协同设计。NeoMem 将内存剖析功能卸载到 CXL 器件侧控制器，并集成了一个名为 NeoProf 的专用硬件单元。NeoProf 能够便捷地监控访存，并向操作系统提供关键的页热度统计以及其他有用的系统状态信息。在操作系统内核侧，我们设计了一种改进的内存分层策略，可基于 NeoProf 的统计实现准确而及时的热页提升（promotion）。我们在真实的基于 FPGA 的 CXL 内存平台与 Linux 内核 v6.3 上实现了 NeoMem。全面评估表明，NeoMem 相比若干现有内存分层方案取得 32%~67% 的几何平均加速。

## 英文关键词

CXL; memory tiering; hot page profiling; hardware/software co-design; FPGA

## 中文关键词

CXL；内存分层；热页剖析；软硬件协同设计；FPGA

[返回 Session 10C](index.md) · [MICRO 2024 主页](../index.md)
