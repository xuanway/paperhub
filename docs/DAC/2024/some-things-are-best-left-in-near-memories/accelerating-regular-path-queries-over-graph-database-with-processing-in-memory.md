---
title: "Accelerating Regular Path Queries over Graph Database with Processing-in-Memory"
description: "DAC 2024 · Some Things are Best Left In/Near Memories · 利用存内处理加速图数据库上的正则路径查询"
tags:
  - "DAC2024"
  - "Regular Path Query"
  - "Processing-in-Memory"
  - "path matching"
---

# Accelerating Regular Path Queries over Graph Database with Processing-in-Memory

**中文标题：** 利用存内处理加速图数据库上的正则路径查询

**所属 Session：** [Some Things are Best Left In/Near Memories](index.md) · [DAC 2024](../index.md)

**作者：** Ruoyan Ma, Shengan Zheng, Guifeng Wang, Jin Pu, Yifan Hua, Wentao Wang, Linpeng Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a89；[DOI](https://doi.org/10.1145/3649329.3656235)

## 英文摘要

Regular path queries (RPQs) in graph databases are bottlenecked by the memory wall. Emerging processing-in-memory (PIM) technologies offer a promising solution to dispatch and execute path matching tasks in parallel within PIM modules. We present Moctopus, a PIM-based data management system for graph databases that supports efficient batch RPQs and graph updates. Moctopus employs a PIM-friendly dynamic graph partitioning algorithm, which tackles graph skewness and preserves graph locality with low overhead for RPQ processing. Moctopus enables efficient graph update by amortizing the host CPU's update overhead to PIM modules. Evaluation of Moctopus demonstrates superiority over the state-ofthe-art traditional graph database.

## 中文摘要

图数据库中的正则路径查询（RPQ）受内存墙所制约，形成瓶颈。新兴的存内处理（PIM）技术为在 PIM 模块内部并行派发并执行路径匹配任务提供了有前景的解决方案。我们提出 Moctopus，一个基于 PIM 的图数据库数据管理系统，可支持高效的批量 RPQ 与图更新。Moctopus 采用一种对 PIM 友好的动态图划分算法，该算法应对图偏斜问题，并以较低开销为 RPQ 处理保持图局部性。Moctopus 通过将主机 CPU 的更新开销分摊到 PIM 模块上，实现高效的图更新。对 Moctopus 的评估表明其优于当前最先进的传统图数据库。

## 英文关键词

Regular Path Query ; Processing-in-Memory ; path matching ; graph partition ; load balance

## 中文关键词

正则路径查询；存内处理；路径匹配；图划分；负载均衡

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
