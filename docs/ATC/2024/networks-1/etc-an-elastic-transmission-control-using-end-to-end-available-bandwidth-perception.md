---
title: "ETC: An Elastic Transmission Control Using End-to-End Available Bandwidth Perception"
description: "ATC 2024 · Networks 1 · ETC：基于端到端可用带宽感知的弹性传输控制"
tags:
  - "ATC2024"
  - "congestion control"
  - "available bandwidth"
  - "transport protocol"
---

# ETC: An Elastic Transmission Control Using End-to-End Available Bandwidth Perception

**中文标题：** ETC：基于端到端可用带宽感知的弹性传输控制

**所属 Session：** [Networks 1](index.md) · [ATC 2024](../index.md)

**作者：** Feixue Han, Qing Li, Peng Zhang, Gareth Tyson, Yong Jiang, Mingwei Xu, Yulong Lan, ZhiCheng Li

**来源：** ATC 2024，pp. 265–284；[官方页面](https://www.usenix.org/conference/atc24/presentation/han)

## 英文摘要

Researchers and practitioners have proposed various transport protocols to keep up with advances in networks and the applications that use them. Current Wide Area Network protocols strive to identify a congestion signal to make distributed but fair judgments. However, existing congestion signals such as RTT and packet loss can only be observed after congestion occurs. We therefore propose Elastic Transmission Control (ETC). ETC exploits the instantaneous receipt rate of N consecutive packets as the congestion signal. We refer to this as the pulling rate, as we posit that the receipt rate can be used to "pull" the sending rate towards a fair share of the capacity. Naturally, this signal can be measured prior to congestion, as senders can access it immediately after the acknowledgment of the first N packets. Exploiting the pulling rate measurements, ETC calculates the optimal rate update steps following a simple elastic principle: the further away from the pulling rate, the faster the sending rate increases. We conduct extensive experiments using both simulated and real networks. Our results show that ETC outperforms the state-of-the-art protocols in terms of both throughput (15% higher than Copa) and latency (20% lower than BBR). Besides, ETC shows superiority in convergence speed and fairness, with a 10× improvement in convergence time even compared to the protocol with the best convergence performance.

## 中文摘要

研究人员与工程实践者提出了多种传输协议，以跟上网络及其所承载应用的进步。当前的广域网协议力图识别某种拥塞信号，以做出分布式但公平的判断。然而，诸如 RTT 与丢包等现有拥塞信号只能在拥塞发生之后才能被观测到。因此，我们提出弹性传输控制（ETC）。ETC 利用连续 N 个数据包的瞬时接收速率作为拥塞信号。我们将其称为拉取速率（pulling rate），因为我们假定该接收速率可被用于把发送速率“拉向”容量的公平份额。自然地，该信号可在拥塞发生之前测得，因为发送方在收到前 N 个数据包的确认之后即可立即获取它。利用拉取速率测量值，ETC 遵循一条简单的弹性原则来计算最优的速率更新步长：距离拉取速率越远，发送速率的增长越快。我们在模拟网络与真实网络上进行了大量实验。结果表明，ETC 在吞吐量（比 Copa 高 15%）与延迟（比 BBR 低 20%）两方面均优于当前最先进的协议。此外，ETC 在收敛速度与公平性上也展现出优势，即使与收敛性能最好的协议相比，其收敛时间也改善了 10×。

## 英文关键词

congestion control ; available bandwidth ; transport protocol ; pulling rate ; fairness

## 中文关键词

拥塞控制；可用带宽；传输协议；拉取速率；公平性

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
