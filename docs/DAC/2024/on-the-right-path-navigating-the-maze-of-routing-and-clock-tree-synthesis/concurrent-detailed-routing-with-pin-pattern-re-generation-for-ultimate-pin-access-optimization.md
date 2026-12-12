---
title: "Concurrent Detailed Routing with Pin Pattern Re-generation for Ultimate Pin Access Optimization"
description: "DAC 2024 · On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis! · 面向极致引脚接入优化的引脚图案再生成并发详细布线"
tags:
  - "DAC2024"
  - "pin access optimization"
  - "detailed routing"
  - "pin pattern re-generation"
---

# Concurrent Detailed Routing with Pin Pattern Re-generation for Ultimate Pin Access Optimization

**中文标题：** 面向极致引脚接入优化的引脚图案再生成并发详细布线

**所属 Session：** [On the Right Path: Navigating the Maze of Routing and Clock Tree Synthesis!](index.md) · [DAC 2024](../index.md)

**作者：** Ying-Jie Jiang, Shao-Yun Fang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a85；[DOI](https://doi.org/10.1145/3649329.3655918)

## 英文摘要

Pin access has become one of the most significant challenges in large-scale full-chip routing due to the continuous reduction in feature sizes and the increasing complexity of designs. The conventional standard cell layout synthesis approaches usually optimize pin accessibility by maximizing pin lengths and access points. However, these predetermined pin patterns greatly occupy routing resources and may contrarily degrade routability. To address this problem, this paper proposes the first work of concurrent detailed routing with pin pattern re-generation to achieve ultimate pin access optimization. A pseudopin extraction and routing technique is proposed that can secure one access point for each input/output pin while allowing the remaining access points to be routable by other nets. The experimental results demonstrate that the proposed method can resolve 89% of local regions that are unroutable with original layout patterns without compromising power and timing performances.

## 中文摘要

由于特征尺寸的不断缩小和设计复杂度的日益增加，引脚接入已成为大规模全芯片布线中最重要的挑战之一。传统的标准单元版图综合方法通常通过最大化引脚长度和接入点来优化引脚可接入性。然而，这些预先确定的引脚图案大量占用布线资源，反而可能降低可布线性。为解决这一问题，本文提出首个通过引脚图案再生成实现极致引脚接入优化的并发详细布线工作。本文提出一种伪引脚提取与布线技术，能够为每个输入/输出引脚确保一个接入点，同时允许其余接入点可被其他线网布线。实验结果表明，所提出的方法能够解决原始版图图案下 89% 的不可布线的局部区域，且不损害功耗与时序性能。

## 英文关键词

pin access optimization ; detailed routing ; pin pattern re-generation ; pseudopin extraction ; standard cell layout

## 中文关键词

引脚接入优化；详细布线；引脚图案再生成；伪引脚提取；标准单元版图

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
