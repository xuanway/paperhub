---
title: "Bandle: Asynchronous State Machine Replication Made Efficient"
description: "EuroSys 2024 · Session D · Bandle：让异步状态机复制变得高效"
tags:
  - "EuroSys2024"
  - "State machine replication"
  - "Consensus"
  - "Asynchrony"
---

# Bandle: Asynchronous State Machine Replication Made Efficient

**中文标题：** Bandle：让异步状态机复制变得高效

**所属 Session：** [Session D](index.md) · [EuroSys 2024](../index.md)

**作者：** Bo Wang（Central South University and Shanghai Jiao Tong University）；Shengyun Liu, He Dong, Xiangzhe Wang（Shanghai Jiao Tong University）；Wenbo Xu（AntChain Platform Division, Ant Group）；Jingjing Zhang（Fudan University）；Ping Zhong（Central South University）；Yiming Zhang（XMU）

**来源：** EuroSys 2024，pp. 265–280；[DOI](https://doi.org/10.1145/3627703.3650091)

## 英文摘要

State machine replication (SMR) uses consensus as its core component for reaching agreement among a group of processes, in order to provide fault-tolerant services. Most SMR protocols, such as Paxos and Raft, are designed in the partial synchrony model. Partially synchronous protocols rely on timing assumptions to elect a special role (such as the leader), which may become the performance bottleneck under a heavy workload. From an engineering perspective, partially synchronous protocols have to wait for a pre-defined period of time and implement a (complicated) failover mechanism in order to replace the faulty leader. In contrast, asynchronous protocols are immune to such problems. This paper presents Bandle, a simple and highly efficient asynchronous SMR protocol. Instead of electing a special role, Bandle evenly assigns sequence numbers to each process and proceeds in a leaderless manner. We further propose a binary agreement protocol, referred to as FlashBA, which decides whether a given proposal can be committed. FlashBA is inspired by Ben-Or's randomized algorithm but leverages a promise mechanism to achieve optimal latency (i.e., one message delay in the best case). An empirical study on the Amazon EC2 platform shows that Bandle delivers exceptional performance when deployed within a data center and across the globe.

## 中文摘要

状态机复制（SMR）以共识为核心组件，在一组进程之间达成一致，从而提供容错服务。Paxos 与 Raft 等多数 SMR 协议都在部分同步模型下设计。部分同步协议依赖时序假设来选举一个特殊角色（如领导者），该角色在重负载下可能成为性能瓶颈。从工程角度看，部分同步协议必须等待一段预定义时间并实现（复杂的）故障切换机制才能替换故障的领导者。相比之下，异步协议天然不受此类问题影响。本文提出 Bandle：一个简单且高效的异步 SMR 协议。Bandle 不选举特殊角色，而是将序列号均匀分配给各进程，以无领导者方式推进。作者进一步提出一个称为 FlashBA 的二元一致性协议，用于判定给定提案能否提交。FlashBA 受 Ben-Or 随机算法启发，但借助承诺（promise）机制实现最优时延（最佳情形下为一个消息延迟）。在 Amazon EC2 平台上的实证研究表明，Bandle 在数据中心内部与跨全球部署时都能提供卓越性能。

## 英文关键词

State machine replication; Consensus; Asynchrony

## 中文关键词

状态机复制；共识；异步性

[返回 Session D](index.md) · [EuroSys 2024 主页](../index.md)
