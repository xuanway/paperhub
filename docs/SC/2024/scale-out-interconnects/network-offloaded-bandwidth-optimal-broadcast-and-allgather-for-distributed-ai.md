---
title: "Network-Offloaded Bandwidth-Optimal Broadcast and Allgather for Distributed AI"
description: "SC 2024 · Scale–Out Interconnects · 面向分布式 AI 的网络卸载带宽最优广播与全收集"
tags:
  - "SC2024"
  - "Data Compression"
  - "Data Movement and Memory"
  - "Distributed Computing"
---

# Network-Offloaded Bandwidth-Optimal Broadcast and Allgather for Distributed AI

**中文标题：** 面向分布式 AI 的网络卸载带宽最优广播与全收集

**所属 Session：** [Scale–Out Interconnects](index.md) · [SC 2024](../index.md)

**作者：** Mikhail Khalilov, Salvatore Di Girolamo, Marcin Chrapek, Rami Nudelman, Gil Bloch, Torsten Hoefler

**来源：** SC 2024，pp. 1649–1665；[DOI](https://doi.org/10.1109/SC41406.2024.00109)

## 英文摘要

In the Fully Sharded Data Parallel (FSDP) training pipeline, collective operations can be interleaved to maximize the communication/computation overlap. In this scenario, outstanding operations such as Allgather and Reduce-Scatter can compete for the injection bandwidth and create pipeline bubbles. To address this problem, we propose a novel bandwidth-optimal Allgather collective algorithm that leverages hardware multicast. We use multicast to build a constant-time reliable Broadcast protocol, a building block for constructing an optimal Allgather schedule. Our Allgather algorithm achieves 2× traffic reduction on a 188-node testbed. To free the host side from running the protocol, we employ SmartNIC offloading. We extract the parallelism in our Allgather algorithm and map it to a SmartNIC specialized for hiding the cost of data movement. We show that our SmartNIC-offloaded collective progress engine can scale to the next generation of 1.6 Tbit/s links.

## 中文摘要

在完全分片数据并行（FSDP）训练流水线中，可以交错集合操作以最大化通信/计算重叠。在此场景下，Allgather 和 Reduce-Scatter 等未完成的操作可能竞争注入带宽并产生流水线气泡。为解决这一问题，我们提出一种利用硬件组播的新型带宽最优 Allgather 集合算法。我们使用组播构建恒定时间的可靠 Broadcast 协议，作为构造最优 Allgather 调度的构件。我们的 Allgather 算法在 188 节点测试床上实现了 2× 的流量降低。为将主机侧从运行该协议中解放出来，我们采用 SmartNIC 卸载。我们提取 Allgather 算法中的并行性并将其映射到专用于隐藏数据移动开销的 SmartNIC 上。我们展示了我们的 SmartNIC 卸载集合推进引擎能够扩展到下一代 1.6 Tbit/s 链路。

## 英文关键词

Networking, AI accelerators, Clusters

## 中文关键词

网络；AI 加速器；集群

[返回 Scale–Out Interconnects](index.md) · [SC 2024 主页](../index.md)
