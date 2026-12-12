---
title: "Boosting Data Center Performance via Intelligently Managed Multi-backend Disaggregated Memory"
description: "SC 2024 · Serverless Computing and Disaggregated Memory · 通过智能管理的多后端解耦内存提升数据中心性能"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Middleware and System Software"
---

# Boosting Data Center Performance via Intelligently Managed Multi-backend Disaggregated Memory

**中文标题：** 通过智能管理的多后端解耦内存提升数据中心性能

**所属 Session：** [Serverless Computing and Disaggregated Memory](index.md) · [SC 2024](../index.md)

**作者：** Jing Wang, Hanzhang Yang, Chao Li, Yiming Zhuansun, Wang Yuan, Cheng Xu, Xiaofeng Hou, Minyi Guo, Yang Hu, Yaqian Zhao

**来源：** SC 2024，pp. 572–589；[DOI](https://doi.org/10.1109/SC41406.2024.00043)

## 英文摘要

Existing disaggregated memory (DM) systems face a problem of underutilized far memory bandwidth, which greatly limits the data throughput when processing data-intensive applications. Specifically, prior works all target runtime design for a single PCIe-based secondary memory device (i.e., single-backend far memory) with low data bandwidth and high system overhead. In this work, we take the first step to realize a well-crafted, multi-backend DM system with scale-out far memory paths. We propose xDM, a novel DM management scheme that can dynamically build and implicitly select appropriate far memory access paths. As part of xDM, we devise a smart far memory configuration strategy that can further optimize bandwidth usage effectiveness by tuning a wide set of key parameters based on synthesized information of application page data. Our design shows up to 3.9× data swap performance speedup, 2.8× data throughput increase, and 5.1× data center task throughput improvement compared with state-of-the-art works.

## 中文摘要

现有的解耦内存（DM）系统面临远端内存带宽利用不足的问题，这极大地限制了处理数据密集型应用时的数据吞吐量。具体而言，此前的工作都针对单一的基于 PCIe 的二级内存设备（即单后端远端内存）进行运行时设计，其数据带宽低、系统开销高。在本工作中，我们迈出第一步，实现了一个精心设计的、具有横向扩展远端内存路径的多后端 DM 系统。我们提出 xDM，一种新颖的 DM 管理方案，能够动态构建并隐式选择合适的远端内存访问路径。作为 xDM 的一部分，我们设计了一种智能的远端内存配置策略，可基于应用页面数据的综合信息调整一系列关键参数，从而进一步优化带宽使用有效性。与最先进的工作相比，我们的设计显示出最高 3.9 倍的数据交换性能加速、2.8 倍的数据吞吐量提升以及 5.1 倍的数据中心任务吞吐量提升。

## 英文关键词

multi-backend, far memory, multi-path, swap

## 中文关键词

多后端；远端内存；多路径；交换

[返回 Serverless Computing and Disaggregated Memory](index.md) · [SC 2024 主页](../index.md)
