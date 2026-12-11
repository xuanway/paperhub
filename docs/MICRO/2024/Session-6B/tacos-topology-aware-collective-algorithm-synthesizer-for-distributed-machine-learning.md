---
title: "TACOS: Topology-Aware Collective Algorithm Synthesizer for Distributed Machine Learning"
description: "MICRO 2024 · Session 6B · TACOS：面向分布式机器学习的拓扑感知集合通信算法综合器"
tags:
  - "MICRO2024"
  - "Collective Communication"
  - "Collective Algorithm Synthesizer"
  - "Distributed Machine Learning"
---

# TACOS: Topology-Aware Collective Algorithm Synthesizer for Distributed Machine Learning

**中文标题：** TACOS：面向分布式机器学习的拓扑感知集合通信算法综合器

**所属 Session：** [Session 6B](index.md) · [MICRO 2024](../index.md)

**作者：** William Won, Midhilesh Elavazhagan, Sudarshan Srinivasan, Swati Gupta, Tushar Krishna

**来源：** MICRO 2024，pp. 856–870；[DOI](https://doi.org/10.1109/MICRO61859.2024.00068)

## 英文摘要

The surge of artificial intelligence, particularly large language models, has driven the rapid development of large-scale machine learning clusters. Executing distributed models on these clusters is often constrained by communication overhead, making efficient utilization of available network resources crucial. As a result, the routing algorithm employed for collective communications (i.e., collective algorithms) plays a pivotal role in determining overall performance. Unfortunately, existing collective communication libraries for distributed machine learning are limited by a fixed set of basic collective algorithms. This limitation hinders communication optimization, especially in modern clusters with heterogeneous and asymmetric topologies. Furthermore, manually designing collective algorithms for all possible combinations of network topologies and collective patterns requires heavy engineering and validation efforts. To address these challenges, this paper presents TACOS, an autonomous synthesizer capable of automatically generating topology-aware collective algorithms tailored to specific collective patterns and network topologies. TACOS is highly flexible, synthesizing an All-Reduce algorithm for a heterogeneous 128-NPU system in just 1.08 seconds, while achieving up to a 4.27× performance improvement over state-of-the-art synthesizers. Additionally, TACOS demonstrates better scalability with polynomial synthesis times, in contrast to NP-hard approaches which only scale to systems with tens of NPUs. TACOS can synthesize for 40K NPUs in just 2.52 hours.

## 中文摘要

人工智能尤其是大语言模型的迅猛发展，推动了大规模机器学习集群的快速演进。在这些集群上执行分布式模型往往受制于通信开销，因此高效利用可用网络资源至关重要。由此，用于集合通信的路由算法（即集合算法）在决定整体性能方面起着关键作用。遗憾的是，面向分布式机器学习的现有集合通信库受限于一组固定的基础集合算法，这阻碍了通信优化，在现代具有异构与非对称拓扑的集群中尤为突出。此外，针对网络拓扑与集合模式的所有可能组合手工设计集合算法，需要繁重的工程与验证投入。为应对这些挑战，本文提出 TACOS——一个自主综合器，能够自动生成针对特定集合模式与网络拓扑量身定制的拓扑感知集合算法。TACOS 具有高度灵活性：为一个异构 128-NPU 系统综合 All-Reduce 算法仅需 1.08 秒，且相比最先进的综合器取得最高 4.27× 的性能提升。此外，TACOS 展现出更好的可扩展性，综合时间呈多项式增长；相比之下，NP 难方法只能扩展到数十个 NPU 的系统。TACOS 可在 2.52 小时内完成 4 万个 NPU 的综合。

## 英文关键词

collective communication; collective algorithm synthesizer; distributed machine learning

## 中文关键词

集合通信；集合算法综合器；分布式机器学习

## 代码与研究制品

- 综合器代码仓库：[https://github.com/astra-sim/tacos](https://github.com/astra-sim/tacos)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13325902](https://doi.org/10.5281/zenodo.13325902)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 6B](index.md) · [MICRO 2024 主页](../index.md)
