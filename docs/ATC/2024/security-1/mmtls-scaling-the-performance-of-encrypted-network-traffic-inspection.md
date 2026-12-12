---
title: "mmTLS: Scaling the Performance of Encrypted Network Traffic Inspection"
description: "ATC 2024 · Security 1 · mmTLS：扩展加密网络流量检测的性能"
tags:
  - "ATC2024"
  - "TLS middlebox"
  - "encrypted traffic inspection"
  - "session key sharing"
---

# mmTLS: Scaling the Performance of Encrypted Network Traffic Inspection

**中文标题：** mmTLS：扩展加密网络流量检测的性能

**所属 Session：** [Security 1](index.md) · [ATC 2024](../index.md)

**作者：** Junghan Yoon, Seunghyun Do, Duckwoo Kim, Taejoong Chung, KyoungSoo Park

**来源：** ATC 2024，pp. 631–648；[官方页面](https://www.usenix.org/conference/atc24/presentation/yoon)

## 英文摘要

Modern network monitoring TLS middleboxes play a critical role in fighting against the abuse by encrypted network traffic. Unfortunately, operating a TLS middlebox often incurs a huge computational overhead as it must translate and relay encrypted traffic from one endpoint to the other. We observe that even a simple TLS proxy drops the throughput of end-to-end TLS sessions by 43% to 73%. What is worse is that recent security enhancement TLS middlebox works levy an even more computational tax. In this paper, we present mmTLS, a scalable TLS middlebox development framework that significantly improves the traffic inspection performance and provides a TLS event programming library with which one can write a TLS middlebox with ease. mmTLS eliminates the traffic relaying cost as it operates on a single end-to-end TLS session by secure session key sharing. This approach is not only beneficial to performance but it naturally guarantees all end-to-end TLS properties except confidentiality. To detect illegal content modification, mmTLS supplements a TLS record with a private tag whose key is kept secret only to TLS endpoints. We find that the extra overhead for private tag generation and verification is minimal when augmented with the first tag generation. Our evaluation demonstrates that mmTLS outperforms the nginx TLS proxy in the split-connection mode by a factor 2.7 to 41.2, and achieves 179 Gbps of traffic relaying throughput.

## 中文摘要

现代网络监控中，TLS 中间盒在对抗加密网络流量的滥用方面发挥着关键作用。遗憾的是，运行 TLS 中间盒往往带来巨大的计算开销，因为它必须把一个端点的加密流量转换并转发到另一个端点。我们观察到，即便一个简单的 TLS 代理也会使端到端 TLS 会话的吞吐量下降 43% 到 73%。更糟的是，近期一些安全增强的 TLS 中间盒工作还会征收更高的计算税。本文提出 mmTLS，一个可扩展的 TLS 中间盒开发框架，显著提升流量检测性能，并提供 TLS 事件编程库，便于轻松编写 TLS 中间盒。mmTLS 通过安全的会话密钥共享，在单个端到端 TLS 会话上进行操作，从而消除流量转发的开销。这一方法不仅有利于性能，还自然地保证除机密性之外的所有端到端 TLS 属性。为检测非法的内容修改，mmTLS 为 TLS 记录补充一个私有标签（private tag），其密钥仅对 TLS 端点保密。我们发现，在与首次标签生成合并时，私有标签生成与验证的额外开销极小。评估表明，mmTLS 在分离连接（split-connection）模式下比 nginx TLS 代理快 2.7 到 41.2 倍，并达到 179 Gbps 的流量转发吞吐量。

## 英文关键词

TLS middlebox ; encrypted traffic inspection ; session key sharing ; traffic relaying ; private tag

## 中文关键词

TLS 中间盒；加密流量检测；会话密钥共享；流量转发；私有标签

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
