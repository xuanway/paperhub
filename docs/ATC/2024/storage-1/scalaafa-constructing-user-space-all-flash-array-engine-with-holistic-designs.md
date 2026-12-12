---
title: "ScalaAFA: Constructing User-Space All-Flash Array Engine with Holistic Designs"
description: "ATC 2024 · Storage 1 · ScalaAFA：以整体化设计构建用户态全闪存阵列引擎"
tags:
  - "ATC2024"
  - "all-flash array"
  - "user-space storage"
  - "solid-state drive"
---

# ScalaAFA: Constructing User-Space All-Flash Array Engine with Holistic Designs

**中文标题：** ScalaAFA：以整体化设计构建用户态全闪存阵列引擎

**所属 Session：** [Storage 1](index.md) · [ATC 2024](../index.md)

**作者：** Shushu Yi, Xiurui Pan, Qiao Li, Qiang Li, Chenxi Wang, Bo Mao, Myoungsoo Jung, Jie Zhang

**来源：** ATC 2024，pp. 141–156；[官方页面](https://www.usenix.org/conference/atc24/presentation/yi-shushu)

## 英文摘要

All-flash array (AFA) is a popular approach to aggregate the capacity of multiple solid-state drives (SSDs) while guaranteeing fault tolerance. Unfortunately, existing AFA engines inflict substantial software overheads on the I/O path, such as the user-kernel context switches and AFA internal tasks (e.g., parity preparation), thereby failing to adopt next-generation high-performance SSDs. Tackling this challenge, we propose ScalaAFA, a unique holistic design of AFA engine that can extend the throughput of next-generation SSD arrays in scale with low CPU costs. context switches while harnessing SSD built-in resources for handling AFA internal tasks. Specifically, in adherence to the lock-free principle of existing user-space storage framework, ScalaAFA substitutes the traditional locks with an efficient message-passing-based permission management scheme to facilitate inter-thread synchronization. Considering the CPU burden imposed by background I/O and parity computation, ScalaAFA proposes to offload these tasks to SSDs. To mitigate host-SSD communication overheads in offloading, ScalaAFA takes a novel data placement policy that enables transparent data gathering and in-situ parity computation. ScalaAFA also addresses two AFA intrinsic issues, metadata persistence and write amplification, by thoroughly exploiting SSD architectural innovations. Comprehensive evaluation results indicate that ScalaAFA can achieve 2.5× write throughput and reduce average write latency by a significant 52.7%, compared to the state-of-the-art AFA engines.

## 中文摘要

全闪存阵列（AFA）是一种流行的方法，可在保证容错的同时聚合多个固态硬盘（SSD）的容量。遗憾的是，现有的 AFA 引擎在 I/O 路径上造成大量软件开销，例如用户态与内核态之间的上下文切换以及 AFA 内部任务（如校验准备），从而无法适配下一代高性能 SSD。为应对这一挑战，我们提出 ScalaAFA，一种独特的 AFA 引擎整体化设计，能够以较低的 CPU 开销随着规模扩大下一代 SSD 阵列的吞吐量。ScalaAFA 绕过用户态与内核态之间的上下文切换，同时利用 SSD 内置资源来处理 AFA 内部任务。具体而言，在遵循现有用户态存储框架的无锁原则的前提下，ScalaAFA 以高效的基于消息传递的权限管理方案取代传统锁，以促进线程间同步。考虑到后台 I/O 与校验计算带来的 CPU 负担，ScalaAFA 提出将这些任务卸载到 SSD。为缓解卸载过程中主机与 SSD 之间的通信开销，ScalaAFA 采用一种新颖的数据放置策略，实现透明的数据汇聚与原地校验计算。ScalaAFA 还通过充分利用 SSD 的架构创新，解决了 AFA 的两个固有问题：元数据持久化与写放大。全面的评估结果表明，与当前最先进的 AFA 引擎相比，ScalaAFA 可实现 2.5⇥ 的写吞吐量并将平均写延迟显著降低 52.7%。

## 英文关键词

all-flash array ; user-space storage ; solid-state drive ; write amplification ; parity computation

## 中文关键词

全闪存阵列；用户态存储；固态硬盘；写放大；校验计算

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
