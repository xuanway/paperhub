---
title: "NetRen: Service Migration-Driven Network Renascence with Synthesizing Updated Configuration"
description: "ASPLOS 2024 · Session 7B · NetRen：服务迁移驱动的网络重生与更新配置综合"
tags:
  - "ASPLOS2024"
  - "Network management"
  - "Network configuration synthesis"
  - "Network optimization"
---

# NetRen: Service Migration-Driven Network Renascence with Synthesizing Updated Configuration

**中文标题：** NetRen：服务迁移驱动的网络重生与更新配置综合

**所属 Session：** [Session 7B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Rongxin Han, Jingyu Wang, Qi Qi, Haifeng Sun, Chaowei Xu, Zhaoyang Wan, Zirui Zhuang, Yichuan Yu, Jianxin Liao

**来源：** ASPLOS 2024 第 3 卷，pp. 708–721；[DOI](https://doi.org/10.1145/3620666.3651365)

## 英文摘要

Changes in enterprise networks require updated configurations. However, manual configurations with slow update efficiency, poor performance, and handling limitations, lead to the unavailability of updated networks. Therefore, we propose an efficient network renascence framework, NetRen, which synthesizes OSPF/BGP configurations driven by service and traffic migration. We follow the workflow of sketch extraction, configuration synthesis, and repair. Initially, comprehensive graphs are constructed to represent configuration sketches. We propose a GraphTrans synthesizer with Transformer’s benefits of long-range focus and parallel reasoning. Training samples with the optimization relationship enable the synthesizer to achieve a mapping that optimizes performance based on configurations. To overcome the satisfiability barrier, configurations from the synthesizer are input to the stepwise configuration repairer as well-initialized solutions, achieving rapid configuration repair. Experiments demonstrate that the consistency of network configurations output by the GraphTrans synthesizer averages 98%. NetRen achieves a 312.4× increase in synthesis efficiency and a 5.83% improvement in network performance.

## 中文摘要

企业网络中的变化需要更新的配置。然而，手工配置更新效率低、性能差且处理能力有限，导致更新后的网络不可用。因此，我们提出一种高效的网络重生框架 NetRen，它以服务与流量迁移为驱动综合 OSPF/BGP 配置。我们遵循草图提取、配置综合与修复的工作流程。首先，构建综合图（comprehensive graphs）来表示配置草图。我们提出 GraphTrans 综合器，发挥 Transformer 在长程关注与并行推理方面的优势。带有优化关系的训练样本使综合器能够实现基于配置优化性能的映射。为克服可满足性障碍，综合器输出的配置作为良好初始化的解输入到逐步配置修复器，从而实现快速的配置修复。实验表明，GraphTrans 综合器输出的网络配置一致性平均达 98%。NetRen 实现综合效率提升 312.4×，网络性能提升 5.83%。

## 英文关键词

Network management ; Network configuration synthesis ; Network optimization ; GraphTrans synthesizer ; Configuration repair

## 中文关键词

网络管理；网络配置综合；网络优化；GraphTrans 综合器；配置修复

[返回 Session 7B](index.md) · [ASPLOS 2024 主页](../index.md)