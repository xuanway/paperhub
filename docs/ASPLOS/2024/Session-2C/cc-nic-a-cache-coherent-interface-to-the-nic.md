---
title: "CC-NIC: a Cache-Coherent Interface to the NIC"
description: "ASPLOS 2024 · Session 2C · CC-NIC：面向 NIC 的缓存一致性接口"
tags:
  - "ASPLOS2024"
  - "cache coherence"
  - "network interface controller"
  - "coherent interconnect"
---

# CC-NIC: a Cache-Coherent Interface to the NIC

**中文标题：** CC-NIC：面向 NIC 的缓存一致性接口

**所属 Session：** [Session 2C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Henry N. Schuh, Arvind Krishnamurthy, David Culler, Henry M. Levy, Luigi Rizzo, Samira Khan, Brent E. Stephens

**来源：** ASPLOS 2024 第 1 卷，pp. 52–68；[DOI](https://doi.org/10.1145/3617232.3624868)

## 英文摘要

Emerging interconnects make peripherals, such as the network interface controller (NIC), accessible through the processor’s cache hierarchy, allowing these devices to participate in the CPU cache coherence protocol. This is a fundamental change from the separate I/O data paths and read-write transaction primitives of today’s PCIe NICs. Our experiments show that the I/O data path characteristics cause NICs to prioritize CPU efficiency at the expense of inflated latency, an issue that can be mitigated by the emerging low-latency coherent interconnects. But, the coherence abstraction is not suited to current host-NIC access patterns. Applying existing signaling mechanisms and data structure layouts in a cache-coherent setting results in extraneous communication and cache retention, limiting performance. Redesigning the interface is necessary to minimize overheads and benefit from the new interactions coherence enables. This work contributes CC-NIC, a host-NIC interface design for coherent interconnects. We model CC-NIC using Intel’s Ice Lake and Sapphire Rapids UPI interconnects, demonstrating the potential of optimizing for coherence. Our results show a maximum packet rate of 1.5Gpps and 980Gbps packet throughput. CC-NIC has 77% lower minimum latency, and 88% lower at 80% load, than today’s PCIe NICs. We also demonstrate application-level core savings. Finally, we show that CC-NIC’s benefits hold across a range of interconnect performance characteristics.

## 中文摘要

新兴互连使网络接口控制器（NIC）等外设可以通过处理器的缓存层次被访问，从而让这些设备参与到 CPU 缓存一致性协议中。这与当今 PCIe NIC 相互独立的 I/O 数据通路与读写事务原语相比是根本性的变化。我们的实验表明，这种 I/O 数据通路特性使 NIC 以牺牲被抬高的时延为代价来优先保证 CPU 效率，而这一问题可通过新兴的低时延一致性互连加以缓解。但是，一致性抽象并不适合当前的主机-NIC 访问模式。在缓存一致性环境中沿用现有的信令机制与数据结构布局，会造成多余的通信与缓存保留，从而限制性能。为最小化开销并从一致性所促成的新交互中获益，重新设计接口是必要的。本工作贡献了 CC-NIC，一种面向一致性互连的主机-NIC 接口设计。我们使用 Intel 的 Ice Lake 和 Sapphire Rapids UPI 互连对 CC-NIC 建模，展示了针对一致性进行优化的潜力。我们的结果显示出最高 1.5Gpps 的包速率与 980Gbps 的包吞吐。相比当今的 PCIe NIC，CC-NIC 的最小时延降低 77%，在 80% 负载下降低 88%。我们还展示了应用层面的核心节省。最后，我们表明 CC-NIC 的收益在一系列互连性能特征下都成立。

## 英文关键词

cache coherence ; network interface controller ; coherent interconnect ; packet throughput ; I/O data path

## 中文关键词

缓存一致性；网络接口控制器；一致性互连；包吞吐；I/O 数据通路

[返回 Session 2C](index.md) · [ASPLOS 2024 主页](../index.md)