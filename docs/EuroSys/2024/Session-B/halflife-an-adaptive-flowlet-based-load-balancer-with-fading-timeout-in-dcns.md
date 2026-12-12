---
title: "Halflife: An Adaptive Flowlet-based Load Balancer with Fading Timeout in DCNs"
description: "EuroSys 2024 · Session B · Halflife：数据中心网络中带衰减超时的自适应 Flowlet 负载均衡器"
tags:
  - "EuroSys2024"
  - "Congestion Control"
  - "Load Balancing"
  - "Flowlet Switching"
---

# Halflife: An Adaptive Flowlet-based Load Balancer with Fading Timeout in DCNs

**中文标题：** Halflife：数据中心网络中带衰减超时的自适应 Flowlet 负载均衡器

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Sen Liu, Yongbo Gao, Zixuan Chen, Jiarui Ye, Haiyang Xu, Furong Liang, Wei Yan, Zerui Tian, Quanwei Sun（Fudan University）；Zehua Guo（Beijing Institute of Technology, Beijing Institute of Technology Zhengzhou Academy of Intelligent Technology, Zhejiang Lab）；Yang Xu（Fudan University, Peng Cheng Laboratory）

**来源：** EuroSys 2024，pp. 66–81；[DOI](https://doi.org/10.1145/3627703.3650062)

## 英文摘要

Modern data centers (DCs) employ various traffic load balancers to achieve high bisection bandwidth. Among them, flowlet switching has shown remarkable performance in both load balancing and upper-layer protocol (e.g., TCP) friendliness. However, flowlet-based load balancers suffer from the inflexibility of flowlet timeout value (FTV) and result in sub-optimal performance under various application workloads. To this end, we propose Halflife, a novel flowlet-based load balancer that leverages fading FTVs to reroute traffic promptly under different workloads without any prior knowledge. Halflife not only balances traffic better, but also avoids the performance degradation caused by frequent oscillation or shifting of flows between paths. Furthermore, Halflife's fading mechanism is not only compatible with most flowlet-based load balancers, such as CONGA and LetFlow, but also improves their performance when leveraging flowlet switching in RDMA network. Through testbed experiments and simulations, we prove that Halflife improves the performance of CONGA and LetFlow by 10% ∼ 150%, and it outperforms other load balancers by 30% ∼ 200% across most application workloads.

## 中文摘要

现代数据中心（DC）采用多种流量负载均衡器来实现高对分带宽。其中，flowlet 交换在负载均衡效果与上层协议（如 TCP）友好性两方面都表现出色。然而，基于 flowlet 的负载均衡器受制于 flowlet 超时值（FTV）不够灵活的问题，在不同应用负载下只能取得次优性能。为此，本文提出 Halflife：一种新颖的基于 flowlet 的负载均衡器，它借助衰减式 FTV（fading FTVs），在无需任何先验知识的情况下即可在不同负载下迅速重路由流量。Halflife 不仅能更好地均衡流量，还避免了因流在路径间频繁振荡或迁移而导致的性能下降。此外，Halflife 的衰减机制不仅与多数基于 flowlet 的负载均衡器（如 CONGA 和 LetFlow）兼容，还能在 RDMA 网络中运用 flowlet 交换时提升它们的性能。通过测试床实验与仿真，作者验证了 Halflife 将 CONGA 与 LetFlow 的性能提升 10%∼150%，并在多数应用负载下优于其他负载均衡器 30%∼200%。

## 英文关键词

Congestion Control; Load Balancing; Flowlet Switching; Data Center Networks; Fading Timeout

## 中文关键词

拥塞控制；负载均衡；Flowlet 交换；数据中心网络；衰减超时

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
