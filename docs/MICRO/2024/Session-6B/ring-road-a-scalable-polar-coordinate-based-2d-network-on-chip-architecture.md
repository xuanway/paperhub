---
title: "Ring Road: A Scalable Polar-Coordinate-based 2D Network-on-Chip Architecture"
description: "MICRO 2024 · Session 6B · Ring Road：基于极坐标的可扩展二维片上网络架构"
tags:
  - "MICRO2024"
  - "Network-on-Chip"
  - "Multi-Chip Network"
  - "Routing Algorithm"
---

# Ring Road: A Scalable Polar-Coordinate-based 2D Network-on-Chip Architecture

**中文标题：** Ring Road：基于极坐标的可扩展二维片上网络架构

**所属 Session：** [Session 6B](index.md) · [MICRO 2024](../index.md)

**作者：** Yinxiao Feng, Wei Li, Kaisheng Ma

**来源：** MICRO 2024，pp. 871–884；[DOI](https://doi.org/10.1109/MICRO61859.2024.00069)

## 英文摘要

Networks-on-chip (NoCs) are scaled out to build large-scale multi-chip networks to meet the growing demand for computing. However, the traditional router-based NoC architecture has significant limitations: 1) The overhead of routers is high, especially for long-distance traffic that traverses numerous chips and hops; 2) On/off-chip traffic is mixed up, so the local NoC performance is dragged down by the cross-chip traffic; 3) The routing design of intra/inter-chip networks is also entangled. The alternative router-less solution based on isolated multi-ring (IMR) can address some of these issues; however, the complete lack of routers leads to wiring overhead and limited scalability thus not suitable for large-scale multi-chip networks. Therefore, we are motivated to design a new network architecture that can reduce router/wiring overhead, isolate on/off-chip traffic, and decouple inter/intra-chip routing design by combining the advantages of both routers and router-less rings. In this paper, we propose Ring Road, in which high-speed isolated multi-rings are integrated with compact routers, thus achieving flexible traffic delivery with less router usage and overhead. A polar-coordinate-based description is presented to describe the topology, and corresponding deadlock-free routing algorithms are discussed. As a standalone NoC, Ring Road is low-cost, low-latency, and high-performance. It can also be scaled out into multi-chip networks without redesigning the on-chip routing regardless of inter-chip topology. With low-cost isolated ring channels, no matter how heavy the cross-chip traffic is, the local NoC performance remains consistent. Circuit implementation and post-synthesis analysis show that Ring Road achieves 1.7 ∼ 2× bandwidth-per-area and 1.6 ∼ 1.9× bandwidth-per-power compared with the traditional mesh router. Cycle-accurate simulation shows that Ring Road achieves better performance and energy efficiency at various workloads and configurations.

## 中文摘要

片上网络（NoC）通过向外扩展来构建大规模多芯片网络，以满足日益增长的计算需求。然而，传统的基于路由器的 NoC 架构存在明显局限：1）路由器开销高，对于需穿越大量芯片与跳数的长距离通信尤为突出；2）片上与片外通信混杂在一起，使本地 NoC 性能被跨芯片流量拖累；3）片内与片间网络的路径设计彼此纠缠。基于隔离多环（isolated multi-ring，IMR）的无路由器替代方案可缓解部分问题，但完全不用路由器会导致布线开销并限制可扩展性，因而并不适合大规模多芯片网络。因此，我们期望设计一种新的网络架构，结合路由器与无路由器环两者的优势，以降低路由器与布线开销、隔离片上与片外通信、并解耦片间与片内的路径设计。本文提出 Ring Road：将高速隔离多环与紧凑路由器相集成，从而以更少的路由器使用与开销实现灵活的流量投递。文中给出基于极坐标的拓扑描述方式，并讨论相应的无死锁路由算法。作为独立的 NoC，Ring Road 具有低成本、低时延与高性能的特点；它还可在不重新设计片上路由的前提下扩展为多芯片网络，且不受片间拓扑形式限制。借助低成本的隔离环通道，无论跨芯片流量多么繁重，本地 NoC 性能都能保持一致。电路实现与综合后分析表明，相比传统网格路由器，Ring Road 取得 1.7 ∼ 2× 的单位面积带宽与 1.6 ∼ 1.9× 的单位功耗带宽。周期精确仿真表明，Ring Road 在多种工作负载与配置下都具有更好的性能与能效。

## 英文关键词

network-on-chip; multi-chip network; isolated multi-ring; polar coordinates; routing algorithm

## 中文关键词

片上网络；多芯片网络；隔离多环；极坐标；路由算法

[返回 Session 6B](index.md) · [MICRO 2024 主页](../index.md)
