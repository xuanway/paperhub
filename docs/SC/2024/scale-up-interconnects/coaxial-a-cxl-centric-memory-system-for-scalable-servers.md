---
title: "COAXIAL: A CXL-Centric Memory System for Scalable Servers"
description: "SC 2024 · Scale–Up Interconnects · COAXIAL：一种面向可扩展服务器的以 CXL 为中心的内存系统"
tags:
  - "SC2024"
  - "Accelerators"
  - "Data Movement and Memory"
  - "Emerging Technologies"
---

# COAXIAL: A CXL-Centric Memory System for Scalable Servers

**中文标题：** COAXIAL：一种面向可扩展服务器的以 CXL 为中心的内存系统

**所属 Session：** [Scale–Up Interconnects](index.md) · [SC 2024](../index.md)

**作者：** Albert Cho, Anish Saxena, Moinuddin Qureshi, Alexandros Daglis

**来源：** SC 2024，pp. 1521–1535；[DOI](https://doi.org/10.1109/SC41406.2024.00101)

## 英文摘要

The memory system is a major performance determinant for server processors. Ever-growing core counts and datasets demand higher memory bandwidth and capacity. DDR— the dominant processor interface to memory—requires a large number of on-chip pins, which is a scarce resource, thus limiting the processor’s memory bandwidth. With limited bandwidth, multiple concurrent memory requests experience significant queuing delays that often overshadow DRAM’s service time and degrade performance. We present COAXIAL, a memory system design for throughput-oriented manycore servers that replaces all of the processor’s DDR interfaces with the pin-efficient CXL interface, which offers 4× higher bandwidth per pin. While such replacement incurs a considerable latency overhead, we demonstrate that, for many workloads, and with careful integration, CXL’s higher bandwidth more than offsets its latency premium. Our evaluation shows that COAXIAL improves the performance of manycore throughput-oriented servers by 1.39× on average and by up to 3×.

## 中文摘要

内存系统是服务器处理器性能的主要决定因素。不断增长的核心数量和数据集要求更高的内存带宽和容量。DDR——处理器与内存之间的主导接口——需要大量片上引脚，而引脚是稀缺资源，从而限制了处理器的内存带宽。在带宽有限的情况下，多个并发内存请求会经历显著的排队延迟，这些延迟常常超过 DRAM 的服务时间并降低性能。我们提出 COAXIAL，一种面向吞吐量导向的众核服务器的内存系统设计，它将处理器所有的 DDR 接口替换为引脚高效的 CXL 接口，后者每引脚提供的带宽高出 4×。虽然这种替换会带来相当大的延迟开销，但我们证明，对于许多工作负载，在精心集成的情况下，CXL 更高的带宽足以抵消其延迟代价。我们的评估显示，COAXIAL 使众核吞吐量导向服务器的性能平均提升 1.39×，最高提升 3×。

## 中文关键词

CXL；内存带宽；众核服务器；排队延迟；引脚效率

[返回 Scale–Up Interconnects](index.md) · [SC 2024 主页](../index.md)
