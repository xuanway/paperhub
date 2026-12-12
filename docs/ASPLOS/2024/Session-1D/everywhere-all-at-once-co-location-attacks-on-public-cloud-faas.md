---
title: "Everywhere All at Once: Co-Location Attacks on Public Cloud FaaS"
description: "ASPLOS 2024 · Session 1D · 处处同时：公共云 FaaS 上的同置攻击"
tags:
  - "ASPLOS2024"
  - "Cloud computing"
  - "Function-as-a-service (FaaS)"
  - "Co-location vulnerability"
---

# Everywhere All at Once: Co-Location Attacks on Public Cloud FaaS

**中文标题：** 处处同时：公共云 FaaS 上的同置攻击

**所属 Session：** [Session 1D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zirui Neil Zhao, Adam Morrison, Christopher W. Fletcher, Josep Torrellas

**来源：** ASPLOS 2024 第 1 卷，pp. 133–149；[DOI](https://doi.org/10.1145/3617232.3624867)

## 英文摘要

Microarchitectural side-channel attacks exploit shared hardware resources, posing significant threats to modern systems. A pivotal step in these attacks is achieving physical host colocation between attacker and victim. This step is especially challenging in public cloud environments due to the widespread adoption of the virtual private cloud (VPC) and the ever-growing size of the data centers. Furthermore, the shift towards Function-as-a-Service (FaaS) environments, characterized by dynamic function instance placements and limited control for attackers, compounds this challenge. In this paper, we present the first comprehensive study on risks of and techniques for co-location attacks in public cloud FaaS environments. We develop two physical host fingerprinting techniques and propose a new, inexpensive methodology for large-scale instance co-location verification. Using these techniques, we analyze how Google Cloud Run places function instances on physical hosts and identify exploitable placement behaviors. Leveraging our findings, we devise an effective strategy for instance launching that achieves 100% probability of co-locating the attacker with at least one victim instance. Moreover, the attacker co-locates with 61%–100% of victim instances in three major Cloud Run data centers.

## 中文摘要

微架构侧信道攻击利用共享硬件资源，对现代系统构成重大威胁。这些攻击的关键一步是实现攻击者与受害者之间在物理主机上的同置（co-location）。由于虚拟私有云（VPC）的广泛采用以及数据中心规模不断增大，这一步骤在公共云环境中尤为困难。此外，向函数即服务（FaaS）环境的转变以动态的函数实例放置和攻击者有限的操控能力为特征，进一步加剧了这一挑战。在本文中，我们首次对公共云 FaaS 环境中同置攻击的风险与技术进行了全面研究。我们开发了两种物理主机指纹识别技术，并提出了一种新的、低成本的大规模实例同置验证方法。利用这些技术，我们分析了 Google Cloud Run 如何将函数实例放置到物理主机上，并识别出可被利用的放置行为。基于我们的发现，我们设计了一种有效的实例启动策略，能以 100% 的概率使攻击者与至少一个受害者实例同置。此外，在三个主要的 Cloud Run 数据中心中，攻击者与 61%–100% 的受害者实例同置。

## 英文关键词

Cloud computing ; Function-as-a-service (FaaS) ; Co-location vulnerability ; Timestamp counter

## 中文关键词

云计算；函数即服务（FaaS）；同置漏洞；时间戳计数器

[返回 Session 1D](index.md) · [ASPLOS 2024 主页](../index.md)