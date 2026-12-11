---
title: "LightPool: A NVMe-oF-based High-performance and Lightweight Storage Pool Architecture for Cloud-Native Distributed Database"
description: "HPCA 2024 · Industrial Track"
tags:
  - "HPCA2024"
  - "Industrial Track"
---

# LightPool: A NVMe-oF-based High-performance and Lightweight Storage Pool Architecture for Cloud-Native Distributed Database

**作者：** Jiexiong Xu, Yiquan Chen, Yi Chen, Zhen Jin, Wenzhi Chen（Zhejiang University / Alibaba Group）；Yijing Wang, Guoju Fang, Qiang Liu（Alibaba Group）；Wenhui Shi, Huasheng Liao, Yang Wang, Hai Lin（AntGroup）

**会议：** HPCA 2024，pp. 983–995；[DOI](https://doi.org/10.1109/HPCA57654.2024.00079)

---

## 中文标题

LightPool：面向云原生分布式数据库的基于 NVMe-oF 的高性能轻量级存储池架构

## 英文摘要

Emerging cloud-native distributed databases rely on local NVMe SSDs to provide high-performance and high-available data services to many cloud applications. However, the database clusters suffer from low utilization of local storage because of the imbalance between CPU and storage capacities within each node. For instance, the OceanBase distributed database cluster, with hundreds of PB local storage capacity, only utilizes around 40% of its local storage. Although disaggregated storage (EBS) can enhance storage utilization by provisioning the CPU and storage independently on demand, they suffer from performance bottlenecks and high costs. In this paper, we propose LightPool, a high-performance and lightweight storage pool architecture large-scale deployed in the OceanBase clusters, enhancing storage resource utilization. The key idea of LightPool is aggregating cluster storage into a storage pool and enabling unified management. In particular, LightPool adopts NVMe-oF to enable high-performance storage resource sharing among cluster nodes and integrate the storage pool with Kubernetes to achieve flexible management and allocation of storage resources. Furthermore, we design the hot-upgrade and hot-migration mechanisms to enhance the availability of LightPool. We have deployed LightPool on over 8500 nodes in production clusters. Statistics show that LightPool can improve storage resource utilization from about 40% to 65%. Experimental results show that the extra latency from LightPool is only about 2.1 µs compared to local storage. Compared to OpenEBS, LightPool enhances bandwidth up to 190.9% in microbenchmarks and throughput up to 6.9% in real-world applications. LightPool is the best practice to deploy NVMe-oF (NVMe/TCP) in the production environment. We also discuss important lessons and experiences learned from the development of LightPool.

## 中文摘要

新兴的云原生分布式数据库依赖本地 NVMe SSD，为众多云应用提供高性能、高可用的数据服务。然而，由于各节点内 CPU 与存储容量不均衡，这类数据库集群的本地存储利用率偏低。例如，拥有数百 PB 本地存储容量的 OceanBase 分布式数据库集群，仅使用了约 40% 的本地存储。虽然解耦式存储（EBS）能够按需独立供给 CPU 与存储以提升存储利用率，却存在性能瓶颈与高成本问题。本文提出 LightPool——一种已在 OceanBase 集群大规模部署的高性能、轻量级存储池架构，用以提升存储资源利用率。LightPool 的核心思想是把集群存储聚合为一个存储池并实现统一管理。具体而言，LightPool 采用 NVMe-oF 在集群节点之间实现高性能的存储资源共享，并将存储池与 Kubernetes 集成，以实现存储资源的灵活管理与分配。此外，我们设计了热升级与热迁移机制以提升 LightPool 的可用性。我们已在生产集群的 8500 多个节点上部署 LightPool。统计表明，LightPool 可将存储资源利用率从约 40% 提升到 65%。实验结果表明，相比本地存储，LightPool 带来的额外时延仅约 2.1 µs；相比 OpenEBS，LightPool 在微基准中带宽最高提升 190.9%，在真实应用中吞吐最高提升 6.9%。LightPool 是在生产环境中部署 NVMe-oF（NVMe/TCP）的最佳实践。我们还讨论了在 LightPool 开发过程中总结的重要经验与教训。

## 英文关键词

NVMe-oF; storage pool; cloud-native distributed database; storage disaggregation; Kubernetes

## 中文关键词

NVMe-oF；存储池；云原生分布式数据库；存储解耦；Kubernetes

[返回 Session 9](index.md) · [HPCA 2024 主页](../index.md)
