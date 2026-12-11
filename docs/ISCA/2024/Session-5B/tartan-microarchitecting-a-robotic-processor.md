---
title: "Tartan: Microarchitecting a Robotic Processor"
description: "ISCA 2024 · Session 5B · Tartan：面向机器人的处理器微架构设计"
tags:
  - "ISCA2024"
  - "Robotics"
  - "Domain-Specific Processors"
  - "Approximate Computing"
---

# Tartan: Microarchitecting a Robotic Processor

**中文标题：** Tartan：面向机器人的处理器微架构设计

**所属 Session：** [Session 5B](index.md) · [ISCA 2024](../index.md)

**作者：** Mohammad Bakhshalipour, Phillip B. Gibbons

**来源：** ISCA 2024，pp. 548–565；[DOI](https://doi.org/10.1109/ISCA59077.2024.00047)

## 英文摘要

This paper presents Tartan, a CPU architecture designed for a wide range of robotic applications. Tartan provides architectural support for common robotic kernels, ensuring its broad utility across different robotic tasks. The architecture effectively addresses both computational and memory bottlenecks, marking a significant advancement over previous works. Key features of Tartan include architectural support for oriented vectorization, approximate acceleration with accurate outcome, robot-semantic prefetching, and intra-application cache partitioning. On the six end-to-end robots in the RoWild Suite, Tartan boosts the performance of legacy robotic software by 1.2× (up to 1.4×), non-approximable software optimized for Tartan by 1.61× (up to 3.54×), and approximable software optimized for Tartan by 2.11× (up to 3.87×).

## 中文摘要

本文提出 Tartan，一种面向广泛机器人应用而设计的 CPU 体系结构（CPU architecture）。Tartan 为常见的机器人计算内核（robotic kernels）提供体系结构层面的支持，从而确保其在各种不同的机器人任务中都具备广泛的适用性。该体系结构有效地同时应对了计算瓶颈与访存（memory）瓶颈这两方面的问题，相对于此前的研究工作而言标志着一次显著的进步。Tartan 的关键特性包括：对定向矢量化（oriented vectorization）的体系结构支持、在保证结果准确的前提下实现的近似加速（approximate acceleration with accurate outcome）、机器人语义预取（robot-semantic prefetching），以及应用内缓存划分（intra-application cache partitioning）。在 RoWild 套件中的六个端到端机器人（end-to-end robots）上，Tartan 将使遗留机器人软件（legacy robotic software）的性能提升 1.2×（最高 1.4×），使为 Tartan 优化过的不可近似（non-approximable）软件提升 1.61×（最高 3.54×），并使为 Tartan 优化过的可近似（approximable）软件提升 2.11×（最高 3.87×）。

## 英文关键词

Robotics; Domain-Specific Processors; Approximate Computing; Specialization

## 中文关键词

机器人；特定领域处理器；近似计算；专用化

[返回 Session 5B](index.md) · [ISCA 2024 主页](../index.md)
