---
title: "Efficient Decentralized Federated Singular Vector Decomposition"
description: "ATC 2024 · Security 2 · 高效的去中心化联邦奇异向量分解"
tags:
  - "ATC2024"
  - "federated SVD"
  - "decentralized"
  - "homomorphic encryption"
---

# Efficient Decentralized Federated Singular Vector Decomposition

**中文标题：** 高效的去中心化联邦奇异向量分解

**所属 Session：** [Security 2](index.md) · [ATC 2024](../index.md)

**作者：** Di Chai, Junxue Zhang, Liu Yang, Yilun Jin, Leye Wang, Kai Chen, Qiang Yang

**来源：** ATC 2024，pp. 1029–1048；[官方页面](https://www.usenix.org/conference/atc24/presentation/chai)

## 英文摘要

Federated singular value decomposition (SVD) is a foundation for many real-world distributed applications. Existing federated SVD studies either require external servers which downgrade privacy protection or leverage homomorphic encryption (HE) to get rid of external servers (i.e., being decentralized) but suffer from significant inefficiencies caused by extensive computational and communication overhead. This paper presents Excalibur 1 , an efficient decentralized federated SVD system. At its core, Excalibur proposes a lightweight matrix protection method to reduce the computational degradation caused by cryptographic operations, improving computation performance. Furthermore, it designs a communication-efficient decentralized SVD workflow based on the quantitative analysis of the design space, optimizing communication performance. To validate the efficiency of Excalibur, we implement a fully functional Excalibur system and evaluate it with real-world applications. Our results show that Excalibur not only removes the external servers but also achieves 3.1× ∼ 6.0× faster performance than state-ofthe-art (SOTA) server-aided method on different shapes of billion-scale data. In addition, Excalibur exhibits > 23000× larger throughput than the SOTA HE-based system.

## 中文摘要

联邦奇异值分解（SVD）是许多真实世界分布式应用的基础。现有的联邦 SVD 研究要么需要外部服务器从而降低隐私保护，要么利用同态加密（HE）摆脱外部服务器（即实现去中心化），但因大量的计算和通信开销而效率极低。本文提出 Excalibur，一个高效的去中心化联邦 SVD 系统。Excalibur 的核心是提出一种轻量级矩阵保护方法，以减少密码学运算带来的计算性能下降，从而提升计算性能。此外，它基于对设计空间的定量分析设计了通信高效的去中心化 SVD 工作流，优化了通信性能。为验证 Excalibur 的效率，我们实现了一个功能完整的 Excalibur 系统，并用真实应用进行评估。结果表明，Excalibur 不仅去除了外部服务器，而且在不同形态的十亿级数据上比最先进（SOTA）的服务器辅助方法快 3.1× ∼ 6.0×。此外，Excalibur 的吞吐量比 SOTA 的基于 HE 的系统大 23000× 以上。

## 英文关键词

federated SVD ; decentralized ; homomorphic encryption ; matrix protection ; communication efficiency

## 中文关键词

联邦 SVD；去中心化；同态加密；矩阵保护；通信效率

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
