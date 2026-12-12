---
title: "Ethane: An Asymmetric File System for Disaggregated Persistent Memory"
description: "ATC 2024 · Storage 1 · Ethane：面向分离式持久内存的非对称文件系统"
tags:
  - "ATC2024"
  - "disaggregated persistent memory"
  - "distributed file system"
  - "memory disaggregation"
---

# Ethane: An Asymmetric File System for Disaggregated Persistent Memory

**中文标题：** Ethane：面向分离式持久内存的非对称文件系统

**所属 Session：** [Storage 1](index.md) · [ATC 2024](../index.md)

**作者：** Miao Cai, Junru Shen, Baoliu Ye

**来源：** ATC 2024，pp. 191–208；[官方页面](https://www.usenix.org/conference/atc24/presentation/cai)

## 英文摘要

The ultra-fast persistent memories (PMs) promise a practical solution towards high-performance distributed file systems. This paper examines and reveals a cascade of three performance and cost issues in the current PM provision scheme, namely expensive cross-node interaction, weak single-node capability, and costly scale-out performance, which not only underutilizes fast PM devices but also magnifies its limited storage capacity and high price deficiencies. To remedy this, we introduce Ethane, a file system built on disaggregated persistent memory (DPM). Through resource separation using fast connectivity technologies, DPM achieves efficient and cost-effective PM sharing while retaining low-latency memory access. To unleash such hardware potentials, Ethane by the imbalanced resource provision feature of DPM. It splits a file system into a control-plane FS and a data-plane FS and designs these two planes to make the best use of the respective hardware resources. Evaluation results demonstrate that Ethane reaps the DPM hardware benefits, performs up to 68× better than modern distributed file systems, and improves data-intensive application throughputs by up to 17×.

## 中文摘要

超快持久内存（PM）为高性能分布式文件系统提供了一种切实可行的解决方案。本文考察并揭示了当前 PM 供给方案中层出不穷的三重性能与成本问题，即昂贵的跨节点交互、薄弱的单节点能力以及高昂的横向扩展性能代价，这些问题不仅使高速 PM 设备无法被充分利用，还放大了其存储容量有限、价格高昂的缺陷。为弥补这些不足，我们提出 Ethane，一个构建在分离式持久内存（DPM）之上的文件系统。通过利用高速互连技术进行资源分离，DPM 在保持低延迟内存访问的同时，实现了高效且高性价比的 PM 共享。为释放此类硬件潜力，Ethane 充分利用了 DPM 资源供给不均衡的特性。它将文件系统拆分为控制平面 FS 与数据平面 FS，并分别设计这两个平面以最大限度地利用各自的硬件资源。评估结果表明，Ethane 收获了 DPM 的硬件收益，性能比现代分布式文件系统高出最多 68×，并将数据密集型应用的吞吐量最多提升 17×。

## 英文关键词

disaggregated persistent memory ; distributed file system ; memory disaggregation ; control plane ; data plane

## 中文关键词

分离式持久内存；分布式文件系统；内存解耦；控制平面；数据平面

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
