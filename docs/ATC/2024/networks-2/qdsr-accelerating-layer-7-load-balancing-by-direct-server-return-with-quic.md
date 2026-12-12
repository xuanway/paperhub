---
title: "QDSR: Accelerating Layer-7 Load Balancing by Direct Server Return with QUIC"
description: "ATC 2024 · Networks 2 · QDSR：用 QUIC 的直接服务器返回加速七层负载均衡"
tags:
  - "ATC2024"
  - "Layer-7 load balancing"
  - "QUIC"
  - "Direct Server Return"
---

# QDSR: Accelerating Layer-7 Load Balancing by Direct Server Return with QUIC

**中文标题：** QDSR：用 QUIC 的直接服务器返回加速七层负载均衡

**所属 Session：** [Networks 2](index.md) · [ATC 2024](../index.md)

**作者：** Ziqi Wei, Zhiqiang Wang, Qing Li, Yuan Yang, Cheng Luo, Fuyu Wang, Yong Jiang, Sijie Yang, Zhenhui Yuan

**来源：** ATC 2024，pp. 715–730；[官方页面](https://www.usenix.org/conference/atc24/presentation/wei)

## 英文摘要

Layer-7(L7) load balancing is a crucial capability for cloud service providers to maintain stable and reliable services. However, high flexibility of the L7 load balancers(LBs) and increasing downlink relaying service result in a heavy workload, which significantly increases the cost of cloud service providers and reduces end-to-end service quality. We proposes QDSR, a new L7 load balancing scheme that uses QUIC and Direct Server Return(DSR) technology. QDSR divides the QUIC connection into independent streams and distributes them to multiple real servers(RSs), enabling real servers to send data directly to the client simultaneously. Due to the lack of redundant relaying, QDSR enables high performance, low latency, and nearly eliminates additional downlink relaying overhead. To evaluate the performance of QDSR, we implemented all its components using Nginx and Apache Traffic Server, deployed them in a real environment testbed, and conducted large-scale simulation experiments using mahimahi. The experimental results show that QDSR can process an additional 4.8%-18.5% of client requests compared to traditional L7 proxy-based load balancing schemes. It can achieve a maximum throughput that is 12.2 times higher in high-load scenarios and significantly reduce end-to-end latency and first packet latency.

## 中文摘要

七层（L7）负载均衡是云服务提供商维持稳定可靠服务的关键能力。然而，L7 负载均衡器（LB）的高灵活性以及不断增长的下行中继服务带来了沉重的工作负载，这显著增加了云服务提供商的成本并降低了端到端服务质量。我们提出 QDSR，一种使用 QUIC 与直接服务器返回（DSR）技术的新型 L7 负载均衡方案。QDSR 将 QUIC 连接划分为相互独立的流，并把它们分发到多个真实服务器（RS），使真实服务器能够同时直接向客户端发送数据。由于不存在冗余中继，QDSR 实现了高性能、低时延，并几乎消除了额外的下行中继开销。为评估 QDSR 的性能，我们用 Nginx 和 Apache Traffic Server 实现了其全部组件，将其部署在真实环境测试床上，并使用 mahimahi 开展了大规模仿真实验。实验结果表明，与传统基于 L7 代理的负载均衡方案相比，QDSR 可多处理 4.8%-18.5% 的客户端请求。在高负载场景下，它可达到最高 12.2 倍的吞吐量，并显著降低端到端时延和首包时延。

## 英文关键词

Layer-7 load balancing ; QUIC ; Direct Server Return ; real server ; stream multiplexing

## 中文关键词

七层负载均衡；QUIC；直接服务器返回；真实服务器；流多路复用

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
