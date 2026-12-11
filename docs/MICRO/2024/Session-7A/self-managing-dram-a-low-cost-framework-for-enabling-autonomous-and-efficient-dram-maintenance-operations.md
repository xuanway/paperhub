---
title: "Self-Managing DRAM: A Low-Cost Framework for Enabling Autonomous and Efficient DRAM Maintenance Operations"
description: "MICRO 2024 · Session 7A · Self-Managing DRAM：实现自主高效 DRAM 维护操作的低成本框架"
tags:
  - "MICRO2024"
  - "DRAM"
  - "Memory Controllers"
  - "Dependability"
---

# Self-Managing DRAM: A Low-Cost Framework for Enabling Autonomous and Efficient DRAM Maintenance Operations

**中文标题：** Self-Managing DRAM：实现自主高效 DRAM 维护操作的低成本框架

**所属 Session：** [Session 7A](index.md) · [MICRO 2024](../index.md)

**作者：** Hasan Hassan, Ataberk Olgun, A. Giray Yağlıkçı, Haocong Luo, Onur Mutlu

**来源：** MICRO 2024，pp. 949–965；[DOI](https://doi.org/10.1109/MICRO61859.2024.00074)

## 英文摘要

The memory controller is in charge of managing DRAM maintenance operations (e.g., refresh, RowHammer protection, memory scrubbing) to reliably operate modern DRAM chips. Implementing new maintenance operations often necessitates modifications in the DRAM interface, memory controller, and potentially other system components. Such modifications are only possible with a new DRAM standard, which takes a long time to develop, likely leading to slow progress in the adoption of new architectural techniques in DRAM chips. We propose a new low-cost DRAM architecture, Self-Managing DRAM (SMD), that enables autonomous in-DRAM maintenance operations by transferring the responsibility for controlling maintenance operations from the memory controller to the SMD chip. To enable autonomous maintenance operations, we make a single, simple modification to the DRAM interface, such that an SMD chip rejects memory controller accesses to DRAM regions (e.g., a subarray or a bank) under maintenance, while allowing memory accesses to other DRAM regions. Thus, SMD enables 1) implementing new in-DRAM maintenance mechanisms (or modifying existing ones) with no further changes in the DRAM interface, memory controller, or other system components, and 2) overlapping the latency of a maintenance operation in one DRAM region with the latency of accessing data in another. We evaluate SMD and show that it 1) can be implemented without adding new pins to the DDRx interface with low latency (0.4% of row activation latency) and area (1.1% of a 45.5 mm² DRAM chip) overhead, 2) achieves 4.1% average speedup across 20 four-core memory-intensive workloads over a DDR4-based system/DRAM co-design technique that intelligently parallelizes maintenance operations with memory accesses, and 3) guarantees forward progress for rejected memory accesses. We believe and hope SMD can enable innovations in DRAM architecture to rapidly come to fruition. We open source all SMD source code and data at https://github.com/CMU-SAFARI/SelfManagingDRAM.

## 中文摘要

内存控制器负责管理 DRAM 维护操作（例如刷新、RowHammer 防护、内存巡检），以可靠地运行现代 DRAM 芯片。实现新的维护操作往往需要改动 DRAM 接口、内存控制器乃至其他系统组件。此类改动只有在新的 DRAM 标准出台时才可能实现，而标准制定耗时漫长，因而很可能拖慢 DRAM 芯片中新架构技术的采纳。我们提出一种新的低成本 DRAM 架构 Self-Managing DRAM（SMD）：它把维护操作的控制职责从内存控制器转移到 SMD 芯片，从而实现 DRAM 内的自主维护操作。为使维护操作能够自主执行，我们对 DRAM 接口做了唯一一处简单修改——SMD 芯片会拒绝内存控制器对处于维护中的 DRAM 区域（例如某个子阵列或 bank）的访问，同时允许对其他 DRAM 区域的内存访问。由此，SMD 使得：1）在不再改动 DRAM 接口、内存控制器或其他系统组件的前提下，即可实现新的 DRAM 内维护机制（或修改既有机制）；2）可将某一 DRAM 区域维护操作的时延与另一区域数据访问的时延相重叠。我们对 SMD 进行评估并表明：1）它无需在 DDRx 接口上增加新引脚，且时延开销（行激活时延的 0.4%）与面积开销（45.5 mm² DRAM 芯片的 1.1%）都很低；2）在 20 个四核访存密集型工作负载上，相比以 DDR4 为基础的、将维护操作与内存访问智能并行的系统/DRAM 协同设计技术，平均加速 4.1%；3）对被拒绝的访问保证前向进展。我们相信并期待 SMD 能促使 DRAM 架构的创新迅速落地。我们已在 https://github.com/CMU-SAFARI/SelfManagingDRAM 开源 SMD 的全部源码与数据。

## 英文关键词

dram; memory controllers; read disturbance; robustness; dependability

## 中文关键词

DRAM；内存控制器；读扰动；鲁棒性；可靠性

## 代码与研究制品

- 代码与数据仓库：[https://github.com/CMU-SAFARI/SelfManagingDRAM](https://github.com/CMU-SAFARI/SelfManagingDRAM)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 7A](index.md) · [MICRO 2024 主页](../index.md)
