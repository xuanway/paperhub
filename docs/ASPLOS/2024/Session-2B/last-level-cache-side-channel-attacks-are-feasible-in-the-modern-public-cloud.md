---
title: "Last-Level Cache Side-Channel Attacks Are Feasible in the Modern Public Cloud"
description: "ASPLOS 2024 · Session 2B · 末级缓存侧信道攻击在现代公共云中是可行的"
tags:
  - "ASPLOS2024"
  - "Cloud computing"
  - "Last-level cache side-channel attack"
  - "Prime+Probe attack"
---

# Last-Level Cache Side-Channel Attacks Are Feasible in the Modern Public Cloud

**中文标题：** 末级缓存侧信道攻击在现代公共云中是可行的

**所属 Session：** [Session 2B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zirui Neil Zhao, Adam Morrison, Christopher W. Fletcher, Josep Torrellas

**来源：** ASPLOS 2024 第 2 卷，pp. 582–600；[DOI](https://doi.org/10.1145/3620665.3640403)

## 英文摘要

Last-level cache side-channel attacks have been mostly demonstrated in highly-controlled, quiescent local environments. Hence, it is unclear whether such attacks are feasible in a production cloud environment. In the cloud, side channels are flooded with noise from activities of other tenants and, in Function-as-a-Service (FaaS) workloads, the attacker has a very limited time window to mount the attack. In this paper, we show that such attacks are feasible in practice, although they require new techniques. We present an end-to-end, cross-tenant attack on a vulnerable ECDSA implementation in the public FaaS Google Cloud Run environment. We introduce several new techniques to improve every step of the attack. First, to speed-up the generation of eviction sets, we introduce L2-driven candidate address filtering and a Binary Search-based algorithm for address pruning. Second, to monitor victim memory accesses with high time resolution, we introduce Parallel Probing. Finally, we leverage power spectral density from signal processing to easily identify the victim’s target cache set in the frequency domain. Overall, using these mechanisms, we extract a median value of 81% of the secret ECDSA nonce bits from a victim container in 19 seconds on average.

## 中文摘要

末级缓存侧信道攻击大多是在高度可控、静默的本地环境中被展示的。因此，这类攻击在生产云环境中是否可行尚不清楚。在云中，侧信道被其他租户活动带来的噪声所淹没；而在函数即服务（FaaS）负载中，攻击者可用于实施攻击的时间窗口非常有限。在本文中，我们表明这类攻击在实践中是可行的，尽管它们需要新的技术。我们展示了在公共 FaaS 环境 Google Cloud Run 中针对一个存在漏洞的 ECDSA 实现的端到端跨租户攻击。我们引入了若干新技术以改进攻击的每一步。首先，为加速驱逐集（eviction set）的生成，我们引入了 L2 驱动的候选地址过滤以及基于二分搜索的地址剪枝算法。其次，为以高时间分辨率监控受害者内存访问，我们引入了并行探测（Parallel Probing）。最后，我们利用信号处理中的功率谱密度，在频域中轻松识别受害者所访问的目标缓存组。总体而言，使用这些机制，我们在平均 19 秒内从受害者容器中提取出秘密 ECDSA nonce 比特的中位值为 81%。

## 英文关键词

Cloud computing ; Last-level cache side-channel attack ; Prime+Probe attack

## 中文关键词

云计算；末级缓存侧信道攻击；Prime+Probe 攻击

[返回 Session 2B](index.md) · [ASPLOS 2024 主页](../index.md)