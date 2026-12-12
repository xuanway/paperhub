---
title: "Config-Snob: Tuning for the Best Configurations of Networking Protocol Stack"
description: "ATC 2024 · Networks 2 · Config-Snob：调优以获得网络协议栈的最佳配置"
tags:
  - "ATC2024"
  - "networking protocol stack"
  - "configuration tuning"
  - "QUIC"
---

# Config-Snob: Tuning for the Best Configurations of Networking Protocol Stack

**中文标题：** Config-Snob：调优以获得网络协议栈的最佳配置

**所属 Session：** [Networks 2](index.md) · [ATC 2024](../index.md)

**作者：** Manaf Bin-Yahya, Yifei Zhao, Hossein Shafieirad, Anthony Ho, Shijun Yin, Fanzhao Wang, Geng Li

**来源：** ATC 2024，pp. 749–766；[官方页面](https://www.usenix.org/conference/atc24/presentation/bin-yahya)

## 英文摘要

Web servers usually use predefined configurations, yet empirical studies have shown that performance can be significantly improved when the configurations of the networking protocol stack (e.g., TCP, QUIC, and congestion control parameters) are carefully tuned due to the fact that a "one-sizefits-all" strategy does not exist. However, dynamically tuning the protocol stack's configurations is challenging: first, the configuration space is ample, and parameters with complex dependencies must be tuned jointly; second, the network condition space is also large, so an adaptive solution is needed to handle clients' diversity and network dynamics; and finally, clients endure unsatisfactory performance degradation due to learning exploration. To this end, we propose Config-Snob, a protocol tuning solution that selects the best configurations based on historical data. Config-Snob exploits the configuration space by tuning several configuration knobs and provides a practical fine-grained client grouping while handling the network environment dynamics. Config-Snob uses a controlled exploration approach to minimize the performance degradation. Config-Snob utilizes causal inference (CI) algorithms to boost the tuning optimization. Config-Snob is implemented in a QUIC-based server and deployed in a large-scale production environment. Our extensive experiments show that the proposed solution improves the completion time over the default configurations by 15% to 36% (mean) and 62% to 70% (median) in the real deployment.

## 中文摘要

Web 服务器通常使用预定义的配置，但实证研究表明，由于并不存在“一刀切”的策略，当网络协议栈的配置（例如 TCP、QUIC 和拥塞控制参数）被仔细调优时，性能可以得到显著提升。然而，动态调优协议栈的配置颇具挑战：首先，配置空间巨大，且具有复杂依赖关系的参数必须联合调优；其次，网络状况空间同样很大，因此需要自适应方案来应对客户端的多样性与网络动态变化；最后，客户端会因学习探索而承受不理想的性能退化。为此，我们提出 Config-Snob，一种基于历史数据选择最佳配置的协议调优方案。Config-Snob 通过调优若干配置旋钮来探索配置空间，并在处理网络环境动态变化的同时提供实用的细粒度客户端分组。Config-Snob 采用受控探索方法来最小化性能退化。Config-Snob 利用因果推断（CI）算法来增强调优优化。Config-Snob 在基于 QUIC 的服务器中实现，并部署在大规模生产环境中。我们的大量实验表明，在真实部署中，与默认配置相比，该方案将完成时间提升了 15% 到 36%（均值）以及 62% 到 70%（中位数）。

## 英文关键词

networking protocol stack ; configuration tuning ; QUIC ; causal inference ; client grouping

## 中文关键词

网络协议栈；配置调优；QUIC；因果推断；客户端分组

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
