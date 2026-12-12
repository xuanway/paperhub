---
title: "SandTable: Scalable Distributed System Model Checking with Specification-Level State Exploration"
description: "EuroSys 2024 · Session H · SandTable：以规范层状态探索实现可扩展的分布式系统模型检验"
tags:
  - "EuroSys2024"
  - "Distributed systems"
  - "model checking"
  - "reliability"
---

# SandTable: Scalable Distributed System Model Checking with Specification-Level State Exploration

**中文标题：** SandTable：以规范层状态探索实现可扩展的分布式系统模型检验

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Ruize Tang（Nanjing University）；Xudong Sun（University of Illinois at Urbana-Champaign）；Yu Huang, Yuyang Wei, Lingzhi Ouyang, Xiaoxing Ma（Nanjing University）

**来源：** EuroSys 2024，pp. 736–753；[DOI](https://doi.org/10.1145/3627703.3650077)

## 英文摘要

Implementation-level distributed system model checkers (DMCKs) have proven valuable in verifying the correctness of real distributed systems. However, they primarily focus on state space reduction, and often have a bottleneck on another crucial dimension: exploration speed. To scale DMCK, we introduce SandTable, a technique for lifting state-space exploration from the implementation level to the specification level, and confirming bugs at the implementation level. We made SandTable practical through a methodology consisting of four essential parts: (1) writing specifications that adhere to the implementation, (2) checking conformance to enhance specification quality and reduce false positives and false negatives, (3) exploring the state space with heuristics for effectiveness and efficiency, and (4) confirming bugs and verifying their fixes in the implementation. We implemented SandTable with the design of transparently verifying unmodified distributed systems on POSIX systems. SandTable was integrated into eight well-established open-source distributed systems that implement consensus protocols such as Raft and Zab. SandTable identified 23 bugs in total, with 18 new bugs, 17 confirmed, and 13 fixed. SandTable demonstrates exceptional scalability, with one machine-day of specification-level exploration checking up to 10^10 distinct states. Furthermore, specification-level exploration offers a significant speedup, 114× -- 2989× faster than implementation-level exploration.

## 中文摘要

实现层（implementation-level）的分布式系统模型检验器（DMCK）已被证明在验证真实分布式系统的正确性方面很有价值。然而，它们主要关注状态空间的约简，并且往往在另一个关键维度上存在瓶颈：探索速度。为了让 DMCK 扩展到更大规模，我们提出 SandTable，一种将状态空间探索从实现层提升到规范层、并在实现层确认缺陷的技术。我们通过一套由四个关键部分构成的方法论使 SandTable 变得实用：（1）编写与实现相符合的规范；（2）检查一致性（conformance）以提升规范质量并减少误报与漏报；（3）以启发式方式探索状态空间，兼顾有效性与效率；（4）在实现中确认缺陷并验证其修复。我们实现了 SandTable，其设计思路是在 POSIX 系统上透明地验证未经修改的分布式系统。SandTable 被集成到八个成熟的、实现了 Raft 和 Zab 等共识协议的开源分布式系统中。SandTable 共发现 23 个缺陷，其中 18 个是新缺陷、17 个得到确认、13 个已被修复。SandTable 展现出卓越的可扩展性，单台机器一天的规范层探索即可检查多达 10^10 个不同状态。此外，规范层探索带来了显著的加速，比实现层探索快 114× 至 2989×。

## 英文关键词

Distributed systems; model checking; reliability

## 中文关键词

分布式系统；模型检验；可靠性

## 代码与研究制品

- 代码仓库：[https://github.com/tangruize/](https://github.com/tangruize/)

以上入口来自论文正文或 Artifact 附录。

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
