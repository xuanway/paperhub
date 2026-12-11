---
title: "HADES: Hardware-Assisted Distributed Transactions in the Age of Fast Networks and SmartNICs"
description: "ISCA 2024 · Session 6C · HADES：快速网络与 SmartNIC 时代的硬件辅助分布式事务"
tags:
  - "ISCA2024"
  - "Distributed Systems"
  - "Transactional Memory"
  - "SmartNIC"
---

# HADES: Hardware-Assisted Distributed Transactions in the Age of Fast Networks and SmartNICs

**中文标题：** HADES：快速网络与 SmartNIC 时代的硬件辅助分布式事务

**所属 Session：** [Session 6C](index.md) · [ISCA 2024](../index.md)

**作者：** Apostolos Kokolis, Antonis Psistakis, Benjamin Reidys, Jian Huang, Josep Torrellas

**来源：** ISCA 2024，pp. 785–800；[DOI](https://doi.org/10.1109/ISCA59077.2024.00062)

## 英文摘要

Transactional-based distributed storage applications such as key-value stores and databases are widely used in the cloud. Recently, the hardware on which these applications run has been rapidly improving, with faster networks and powerful network interface cards (NICs). A result of these hardware advances is that the inefficiencies of distributed software have become increasingly obvious. To address this problem, we analyze the sources of software overhead in these distributed transactional applications and propose new hardware structures to eliminate them. The proposed hardware includes Bloom filters for a variety of tasks and SmartNICs for efficient remote communication. We then develop HADES, a new distributed transactional protocol that leverages this hardware to support low-overhead distributed transactions. We also propose a hybrid hardware-software implementation of HADES. Our evaluation shows that HADES increases the throughput of distributed transactional workloads by 2.7× on average over a state-of-the-art distributed transactional system.

## 中文摘要

基于事务的分布式存储应用（例如键值存储与数据库）在云中被广泛使用。近来，这些应用所运行的硬件一直在快速改进，网络变得更快，网络接口卡（NIC）也更为强大。这些硬件进展带来的一个结果是，分布式软件的低效之处变得愈发明显。为解决这一问题，我们分析了这类分布式事务应用中软件开销的来源，并提出新的硬件结构来消除这些开销。所提出的硬件包括用于多种任务的 Bloom 过滤器，以及用于高效远程通信的 SmartNIC。随后我们开发了 HADES，这是一种新的分布式事务协议，它利用上述硬件来支持低开销的分布式事务。我们还提出了 HADES 的软硬件混合实现。我们的评估表明，相对于最先进的分布式事务系统，HADES 使分布式事务工作负载的吞吐量平均提升 2.7×。

## 英文关键词

Distributed Systems; Transactional Memory; SmartNIC

## 中文关键词

分布式系统；事务内存；SmartNIC

[返回 Session 6C](index.md) · [ISCA 2024 主页](../index.md)
