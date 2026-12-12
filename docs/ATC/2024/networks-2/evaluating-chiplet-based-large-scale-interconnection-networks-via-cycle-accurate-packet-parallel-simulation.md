---
title: "Evaluating Chiplet-based Large-Scale Interconnection Networks via Cycle-Accurate Packet-Parallel Simulation"
description: "ATC 2024 · Networks 2 · 通过周期精确的包并行仿真评估基于 chiplet 的大规模互连网络"
tags:
  - "ATC2024"
  - "chiplet"
  - "interconnection network"
  - "cycle-accurate simulation"
---

# Evaluating Chiplet-based Large-Scale Interconnection Networks via Cycle-Accurate Packet-Parallel Simulation

**中文标题：** 通过周期精确的包并行仿真评估基于 chiplet 的大规模互连网络

**所属 Session：** [Networks 2](index.md) · [ATC 2024](../index.md)

**作者：** Yinxiao Feng, Yuchen Wei, Dong Xiang, Kaisheng Ma

**来源：** ATC 2024，pp. 731–748；[官方页面](https://www.usenix.org/conference/atc24/presentation/feng-yinxiao)

## 英文摘要

The Chiplet architecture has achieved great success in recent years. However, chiplet-based networks are significantly different from traditional networks, thus presenting new challenges in evaluation. On the one hand, on-chiplet and offchiplet networks are tightly coupled; therefore, the entire heterogeneous network must be designed and evaluated jointly rather than separately. On the other hand, existing network simulators cannot efficiently evaluate large-scale chiplet-based networks with cycle-accurate accuracy. In this paper, we present the design and implementation of the Chiplet Network Simulator (CNSim), a cycle-accurate packet-parallel simulator supporting efficient simulation for large-scale chiplet-based (shared-memory) networks. In CNSim, a packet-centric simulation architecture and an atomic-based hyper-threading mechanism are adopted, accelerating simulation speed by 11× ∼ 14× compared with existing cycle-accurate simulators. Besides, we implement the heterogeneous router/link microarchitecture and many other features, including hierarchical topologies, adaptive routing, and real workload traces integration. Based on CNSim, two typical chiplet-based networks, which cannot be efficiently simulated by existing simulators, are systematically evaluated. The advantages and limitations of chiplet-based networks are revealed through systematical cycle-accurate simulations. The simulator and evaluation framework are open-sourced to the community § .

## 中文摘要

Chiplet 架构近年来取得了巨大成功。然而，基于 chiplet 的网络与传统网络有显著差异，因此在评估方面带来了新的挑战。一方面，chiplet 内（on-chiplet）与 chiplet 间（off-chiplet）网络紧密耦合；因此必须对整个异构网络进行联合设计与评估，而不是分开进行。另一方面，现有网络仿真器无法以周期精确的精度高效评估大规模基于 chiplet 的网络。本文介绍 Chiplet 网络仿真器（CNSim）的设计与实现，它是一个周期精确的包并行仿真器，支持对大规模基于 chiplet 的（共享内存）网络进行高效仿真。在 CNSim 中，采用了以包为中心的仿真架构和基于原子操作的超线程机制，相比现有周期精确仿真器将仿真速度提升 11× ∼ 14×。此外，我们实现了异构路由器/链路微架构以及许多其他特性，包括层次化拓扑、自适应路由和真实负载 trace 集成。基于 CNSim，我们系统地评估了两种典型的基于 chiplet 的网络，而现有仿真器无法对它们进行高效仿真。通过系统性的周期精确仿真，揭示了基于 chiplet 的网络的优点与局限。该仿真器与评估框架已开源给社区。

## 英文关键词

chiplet ; interconnection network ; cycle-accurate simulation ; packet-parallel simulation ; adaptive routing

## 中文关键词

chiplet；互连网络；周期精确仿真；包并行仿真；自适应路由

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
