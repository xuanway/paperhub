---
title: "SplitFT: Fault Tolerance for Disaggregated Datacenters via Remote Memory Logging"
description: "EuroSys 2024 · Session G · SplitFT：通过远程内存日志为分离式数据中心提供容错"
tags:
  - "EuroSys2024"
  - "Fault-tolerance"
  - "Disaggregation"
  - "Remote Memory"
---

# SplitFT: Fault Tolerance for Disaggregated Datacenters via Remote Memory Logging

**中文标题：** SplitFT：通过远程内存日志为分离式数据中心提供容错

**所属 Session：** [Session G](index.md) · [EuroSys 2024](../index.md)

**作者：** Xuhao Luo（University of Illinois at Urbana-Champaign）；Ramnatthan Alagappan, Aishwarya Ganesan（University of Illinois Urbana-Champaign and VMware Research）

**来源：** EuroSys 2024，pp. 590–607；[DOI](https://doi.org/10.1145/3627703.3629561)

## 英文摘要

We introduce SplitFt, a new fault-tolerance approach for storage-centric applications in disaggregated data centers. SplitFt uses a novel split architecture, where large writes are directly performed on the underlying disaggregated storage system, while small writes are made fault-tolerant within the compute layer. The split architecture enables applications to achieve strong durability guarantees without compromising performance. SplitFt makes small writes fault-tolerant using a new abstraction called near-compute logs or Ncl, which leverages underutilized memory on remote nodes to log small writes in a fast, cheap, and transparent manner. We port three POSIX applications (RocksDB, Redis, and SQLite) to SplitFt and show that they offer strong guarantees compared to weak versions of the applications that can lose data; SplitFt applications do so while approximating weak versions' performance (only 0.1%-10% overhead under YCSB). Compared to strong versions, SplitFt improves performance significantly (2.5× to 27× under write-heavy workloads)

## 中文摘要

我们提出 SplitFT，一种面向分离式数据中心中存储密集型应用的新型容错方法。SplitFT 采用一种新颖的分离架构，其中大写入直接在下层的分离式存储系统上执行，而小写入则在计算层内部实现容错。这种分离架构使应用能够在不受性能损失的前提下获得强持久性保证。SplitFT 使用一种称为近计算日志（near-compute logs，NCL）的新抽象来实现小写入的容错，该抽象利用远程节点上未被充分利用的内存，以快速、廉价且透明的方式对小写入进行日志记录。我们将三个 POSIX 应用（RocksDB、Redis 和 SQLite）移植到 SplitFT，并表明相比可能丢失数据的弱保证版本，它们提供了强保证；SplitFT 应用在做到这一点的同时还接近弱版本的性能（在 YCSB 下仅有 0.1%–10% 的开销）。与强保证版本相比，SplitFT 显著提升了性能（在写密集型负载下为 2.5× 到 27×）。

## 英文关键词

Fault-tolerance; Disaggregation; Remote Memory; Storage

## 中文关键词

容错；资源分离；远程内存；存储

[返回 Session G](index.md) · [EuroSys 2024 主页](../index.md)
