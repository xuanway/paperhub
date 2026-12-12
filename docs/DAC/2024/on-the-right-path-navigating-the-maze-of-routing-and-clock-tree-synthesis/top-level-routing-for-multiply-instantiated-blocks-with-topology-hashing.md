---
title: "Top-Level Routing for Multiply-Instantiated Blocks with Topology Hashing"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · 基于拓扑哈希的多重实例化模块顶层布线"
tags:
  - "DAC2024"
  - "top-level routing"
  - "multiply-instantiated blocks"
  - "topology hashing"
---

# Top-Level Routing for Multiply-Instantiated Blocks with Topology Hashing

**中文标题：** 基于拓扑哈希的多重实例化模块顶层布线

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Jiarui Wang, Xun Jiang, Yibo Lin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a17；[DOI](https://doi.org/10.1145/3649329)

## 英文摘要

Modern System-on-Chip (SoC) design is divided into hierarchical instances using the multiply-instantiated block (MIB) technique to simplify the design process. Top-level routing aims at providing routing prototyping between those instances. It requires consideration of replicated routing paths that can either be utilized for routing or remain as floating segments. Conventional path-searching based algorithm often fails to find a legal solution under such a scenario. To address this, we propose an effective and efficient top-level routing framework for MIBs by hashing the topology of each net and using a group maze routing scheme. Experimental results demonstrate promising performance compared to the winners of the MIB-aware top-level router contest 2022 organized by Synopsys.

## 中文摘要

现代系统级芯片（SoC）设计采用多重实例化模块（MIB）技术划分为层次化实例，以简化设计流程。顶层布线旨在为这些实例之间提供布线原型。它需要考虑复制出来的布线路径，这些路径既可能被用于布线，也可能保持为悬空段。在这种场景下，传统的基于路径搜索的算法往往无法找到合法解。为解决这一问题，我们提出一个有效且高效的 MIB 顶层布线框架，通过对每条线网的拓扑进行哈希并采用成组迷宫布线方案。实验结果表明，与 Synopsys 组织的 2022 年 MIB 感知顶层布线竞赛的获奖者相比，本方法展现出颇具前景的性能。

## 英文关键词

top-level routing ; multiply-instantiated blocks ; topology hashing ; group maze routing ; SoC design

## 中文关键词

顶层布线；多重实例化模块；拓扑哈希；成组迷宫布线；SoC 设计

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
