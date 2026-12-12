---
title: "Dashing and Star: Byzantine Fault Tolerance with Weak Certificates"
description: "EuroSys 2024 · Session D · Dashing 与 Star：基于弱证书的拜占庭容错"
tags:
  - "EuroSys2024"
  - "Byzantine Fault Tolerance"
  - "Weak Certificates"
  - "Consensus"
---

# Dashing and Star: Byzantine Fault Tolerance with Weak Certificates

**中文标题：** Dashing 与 Star：基于弱证书的拜占庭容错

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Sisi Duan（Tsinghua University）；Haibin Zhang（Yangtze Delta Region Institute of Tsinghua University, Zhejiang）；Xiao Sui（Shandong University）；Baohan Huang（Beijing Institute of Technology）；Changchun Mu（Digital Currency Institute, the People's Bank of China）；Gang Di（Digital Currency Institute, the People's Bank of China and Tsinghua University）；Xiaoyun Wang（Tsinghua University）

**来源：** EuroSys 2024，pp. 250–264；[DOI](https://doi.org/10.1145/3627703.3650073)

## 英文摘要

State-of-the-art Byzantine fault-tolerant (BFT) protocols assuming partial synchrony such as SBFT and HotStuff use regular certificates obtained from 2 f + 1 (partial) signatures. We show that one can use weak certificates obtained from only f + 1 signatures to assist in designing more robust and more efficient BFT protocols. We design and implement two BFT systems: Dashing (a family of two HotStuff-style BFT protocols) and Star (a parallel BFT framework). We first present Dashing1 that targets both efficiency and robustness using weak certificates. Dashing1 is also network adaptive in the sense that it can leverage network connection discrepancy to improve performance. We show that Dashing1 outperforms HotStuff in various failure-free and failure scenarios. We then present Dashing2 enabling a one-phase fast path by using strong certificates from 3 f + 1 signatures. We then leverage weak certificates to build Star, a highly scalable BFT framework that delivers transactions from n - f replicas. Star compares favorably with existing protocols in terms of liveness, communication, state transfer, scalability, and/or robustness under failures. We demonstrate that Dashing achieves 47%-107% higher peak throughput than HotStuff for experiments on Amazon EC2. Meanwhile, unlike all known BFT protocols whose performance degrades as f grows large, the peak throughput of Star increases as f grows. When deployed in a WAN with 91 replicas across five continents, Star achieves an impressive throughput of 256 ktx/sec, 2.38x that of Narwhal.

## 中文摘要

SBFT、HotStuff 等假设部分同步的最先进拜占庭容错（BFT）协议，使用由 2f+1 个（部分）签名获得的常规证书。本文表明，可以使用仅由 f+1 个签名获得的弱证书，来协助设计更健壮、更高效的 BFT 协议。作者设计并实现了两个 BFT 系统：Dashing（包含两种 HotStuff 风格协议的协议族）与 Star（一个并行 BFT 框架）。作者首先提出 Dashing1，它借助弱证书同时兼顾效率与健壮性；Dashing1 还具备网络自适应能力，可利用网络连接的差异提升性能。作者表明 Dashing1 在多种无故障与故障场景下均优于 HotStuff。随后提出 Dashing2，通过使用由 3f+1 个签名得到的强证书来支持单阶段快速路径。作者进一步利用弱证书构建了 Star——一个高度可扩展的 BFT 框架，可从 n−f 个副本交付交易。Star 在活性、通信、状态传输、可扩展性与故障下健壮性等方面均优于现有协议。在 Amazon EC2 上的实验表明，Dashing 的峰值吞吐比 HotStuff 高 47%–107%；同时，不同于所有已知 BFT 协议性能会随 f 增大而下降，Star 的峰值吞吐随 f 增大而上升。当部署在横跨五大洲、含 91 个副本的广域网中时，Star 取得了 25.6 万 tx/sec 的可观吞吐，是 Narwhal 的 2.38 倍。

## 英文关键词

Byzantine Fault Tolerance; Weak Certificates; Consensus; Partial Synchrony; State Machine Replication

## 中文关键词

拜占庭容错；弱证书；共识；部分同步；状态机复制

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
