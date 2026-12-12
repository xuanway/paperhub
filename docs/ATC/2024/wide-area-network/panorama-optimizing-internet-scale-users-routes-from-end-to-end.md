---
title: "Panorama: Optimizing Internet-scale Users’ Routes from End to End"
description: "ATC 2024 · Wide Area Network · Panorama：端到端优化互联网规模用户的路由"
tags:
  - "ATC2024"
  - "overlay network"
  - "traffic engineering"
  - "real-time application"
---

# Panorama: Optimizing Internet-scale Users’ Routes from End to End

**中文标题：** Panorama：端到端优化互联网规模用户的路由

**所属 Session：** [Wide Area Network](index.md) · [ATC 2024](../index.md)

**作者：** Geng Li, Shuihai Hu, Kun Tan

**来源：** ATC 2024，pp. 935–950；[官方页面](https://www.usenix.org/conference/atc24/presentation/li-geng)

## 英文摘要

Network performance is critical to the user experience of many real-time interactive applications, such as video conferencing and live streaming. Empirical studies [46] show that transport latency over 300ms would become unacceptable, leading to significant user satisfaction declining. Unfortunately, due to the best-effort nature of Internet, such strict performance requirement can hardly be fully met. Despite continuous efforts have been made to improve the performance of Internet (e.g., overlay routing optimization and content delivery network), we are still far from delivering satisfying network performance for these applications. The stringent network requirements, the world-wide cross-continental network transfers, and the large-scale Internet-wide users, together make it a complex challenge to deliver ideal user experience for emerging real-time applications. In this paper, we present Panorama, a scalable system for delivering desired user experience to real-time applications over a globally distributed overlay network. Specifically, Panorama takes a centralized approach with end-to-end multiobjective traffic engineering optimization to meet tight performance requirement for real-time applications, and in the meanwhile achieving good scalability with a batch of optimizations including intelligent measurement-based user/session grouping and parallelizable path calculation. We evaluate Panorama based on 81 million selected real-world traces in deployment environment with clients across 66 countries. The extensive evaluation demonstrates that Panorama can support a routing service for millions of users, while providing latency lower than 200ms for 96.34% of the communication sessions, and improving SLA satisfaction by up to 88.0%.

## 中文摘要

网络性能对许多实时交互应用（如视频会议和直播）的用户体验至关重要。实证研究 [46] 表明，超过 300ms 的传输时延将变得不可接受，导致用户满意度显著下降。不幸的是，由于互联网的尽力而为特性，如此严格的性能要求很难被完全满足。尽管人们持续努力改善互联网性能（例如覆盖路由优化和内容分发网络），我们仍远未能为这些应用提供令人满意的网络性能。严格的网络需求、全球跨洲的网络传输以及互联网规模的大量用户，共同使得为新兴实时应用提供理想用户体验成为一项复杂挑战。本文提出 Panorama，一个可扩展的系统，用于在全局分布式覆盖网络上为实时应用提供期望的用户体验。具体而言，Panorama 采用集中式方法，通过端到端多目标流量工程优化来满足实时应用的严苛性能要求，同时借助一系列优化（包括基于智能测量的用户/会话分组和可并行化的路径计算）实现良好的可扩展性。我们基于部署环境中 8100 万条选定的真实世界 trace、覆盖 66 个国家的客户端来评估 Panorama。广泛的评估表明，Panorama 可为数百万用户提供路由服务，同时为 96.34% 的通信会话提供低于 200ms 的时延，并将 SLA 满足率最高提升 88.0%。

## 英文关键词

overlay network ; traffic engineering ; real-time application ; latency ; SLA

## 中文关键词

覆盖网络；流量工程；实时应用；时延；SLA

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
