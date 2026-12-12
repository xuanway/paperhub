---
title: "Totoro: A Scalable Federated Learning Engine for the Edge"
description: "EuroSys 2024 · Session C · Totoro：面向边缘的可扩展联邦学习引擎"
tags:
  - "EuroSys2024"
  - "Distributed and parallel systems for machine learning"
  - "federated learning"
  - "edge computing"
---

# Totoro: A Scalable Federated Learning Engine for the Edge

**中文标题：** Totoro：面向边缘的可扩展联邦学习引擎

**所属 Session：** [Session C](index.md) · [EuroSys 2024](../index.md)

**作者：** Cheng-Wei Ching（University of California Santa Cruz）；Xin Chen（Georgia Institute of Technology）；Taehwan Kim, Bo Ji（Virginia Tech）；Qingyang Wang（Louisiana State University）；Dilma Da Silva（Texas A&M University）；Liting Hu（University of California Santa Cruz and Virginia Tech）

**来源：** EuroSys 2024，pp. 182–199；[DOI](https://doi.org/10.1145/3627703.3629575)

## 英文摘要

Federated Learning (FL) is an emerging distributed machine learning (ML) technique that enables in-situ model training and inference on decentralized edge devices. We propose Totoro, a novel scalable FL engine, that enables massive FL applications to run simultaneously on edge networks. The key insight is to explore a distributed hash table (DHT)-based peer-to-peer (P2P) model to re-architect the centralized FL system design into a fully decentralized one. In contrast to previous studies where many FL applications shared one centralized parameter server, Totoro assigns a dedicated parameter server to each individual application. Any edge node can act as any application's coordinator, aggregator, client selector, worker (participant device), or any combination of the above, thereby radically improving scalability and adaptivity. Totoro introduces three innovations to realize its design: a locality-aware P2P multi-ring structure, a publish/subscribe-based forest abstraction, and a bandit-based exploitation-exploration path planning model. Real-world experiments on 500 Amazon EC2 servers show that Totoro scales gracefully with the number of FL applications and Nedge nodes, speeds up the total training time by 1.2×- 14.0×, achieves O(log N) hops for model dissemination and gradient aggregation with millions of nodes, and efficiently adapts to the practical edge networks and churns.

## 中文摘要

联邦学习（FL）是一种新兴的分布式机器学习技术，可在去中心化的边缘设备上就地开展模型训练与推理。本文提出 Totoro：一个新颖的可扩展联邦学习引擎，使海量联邦学习应用能够同时在边缘网络上运行。其核心洞见在于探索一种基于分布式哈希表（DHT）的点对点（P2P）模型，把中心化的联邦学习系统设计重构为完全去中心化的架构。与以往众多联邦学习应用共享单个中心化参数服务器的做法不同，Totoro 为每个应用分配专用的参数服务器；任一边缘节点都可充当任意的协调者、聚合者、客户端选择器、工作节点（参与设备），或其任意组合，从而极大提升了可扩展性与自适应性。Totoro 通过三项创新实现其设计：局部性感知的 P2P 多环结构、基于发布/订阅的森林抽象，以及基于多臂老虎机的开发—探索式路径规划模型。在 500 台 Amazon EC2 服务器上的真实实验表明，Totoro 随联邦学习应用数量与边缘节点数 N 优雅扩展，将总训练时间缩短 1.2×–14.0×，在百万节点规模下实现 O(log N) 跳的模型分发与梯度聚合，并能高效适应实际边缘网络与节点抖动。

## 英文关键词

Distributed and parallel systems for machine learning; federated learning; edge computing

## 中文关键词

面向机器学习的分布式与并行系统；联邦学习；边缘计算

[返回 Session C](index.md) · [EuroSys 2024 主页](../index.md)
