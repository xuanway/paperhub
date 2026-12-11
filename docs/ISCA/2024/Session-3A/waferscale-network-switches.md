---
title: "Waferscale Network Switches"
description: "ISCA 2024 · Session 3A · 晶圆级网络交换机"
tags:
  - "ISCA2024"
  - "waferscale integration"
  - "network switch"
  - "chiplets"
---

# Waferscale Network Switches

**中文标题：** 晶圆级网络交换机

**所属 Session：** [Session 3A](index.md) · [ISCA 2024](../index.md)

**作者：** Shuangliang Chen, Saptadeep Pal, Rakesh Kumar

**来源：** ISCA 2024，pp. 215–229；[DOI](https://doi.org/10.1109/ISCA59077.2024.00025)

## 英文摘要

In spite of being a key determinant of latency, cost, power, space, and capability of modern computer systems, network switch radix has not seen much growth over the years due to poor scaling of off-chip IO pitches and switch die sizes. We consider waferscale integration (WSI) as a way to increase the size of the switch substrate to be much bigger than a single die and ask the question: can we use WSI to enable network switches that have dramatically higher radix than today's switches? We show that while a waferscale network switch can support up to 32x higher radix than state-of-the-art network switches when only area constraints are considered, the actual radix of a waferscale network switch is not area-limited. Rather, it is limited by a combination of internal bandwidth, external bandwidth, and power density. In fact, without optimizations, benefits of a waferscale network switch are minimal. To address the scalability bottlenecks, we propose a heterogeneous network switch design that reduces switch power by 30.8%-33.5% which, in turn, allows an increase in radix (by up to 4x) by increasing internal I/O bandwidth at the expense of energy efficiency. We also propose subswitch deradixing that increases the overall radix by 2x by decreasing the radix of the subswitches to alleviate the internal I/O bottleneck. We use Area I/O and Optical I/O schemes to alleviate the external I/O bandwidth bottlenecks of conventional SerDes-based external connectivity. In addition to scalability optimization, we present optimizations such as low latency buffering and proprietary routing that improve the performance of waferscale switches. Finally, we present a system architecture for a waferscale network switch that supports its port count, power delivery, and cooling requirements in a compact form factor. We show that the switch can be used to enable new computing systems such as single-switch datacenters and massive scale singular GPUs. It can also lead to a dramatic reduction in datacenter network costs. Overall, this is the first work quantifying the benefits of waferscale switches and identifying and addressing the unique challenges and opportunities in building them.

## 中文摘要

尽管交换机的 radix（即端口数）是决定现代计算机系统时延、成本、功耗、空间与能力的关键因素，但由于片外 I/O 间距与交换机芯片尺寸的缩放（scaling）效果不佳，radix 多年来并未显著增长。我们将晶圆级集成（waferscale integration, WSI）视为一种把交换机衬底尺寸扩大到远大于单个芯片的途径，并提出这样一个问题：能否利用 WSI 实现 radix 远高于当今交换机的网络交换机？我们表明，若仅考虑面积约束，晶圆级网络交换机可支持比最先进网络交换机高最多 32 倍的 radix；然而晶圆级网络交换机的实际 radix 并不受面积限制，而是受内部带宽、外部带宽与功率密度三者的共同限制。事实上，若不加优化，晶圆级网络交换机的收益十分有限。为应对可扩展性瓶颈，我们提出一种异构网络交换机设计，将交换机功耗降低 30.8%–33.5%，这进而允许以牺牲能效为代价，通过提高内部 I/O 带宽将 radix 提升（最多 4 倍）。我们还提出称为「子交换机降 radix」（subswitch deradixing）的方法，通过降低子交换机的 radix 来缓解内部 I/O 瓶颈，从而将整体 radix 提升 2 倍。我们采用面阵 I/O（Area I/O）与光 I/O（Optical I/O）方案，以缓解传统基于 SerDes 的外部连接所面临的外部 I/O 带宽瓶颈。除可扩展性优化之外，我们还给出低时延缓存（low latency buffering）与专有路由（proprietary routing）等优化，以提升晶圆级交换机的性能。最后，我们提出一种晶圆级网络交换机的系统架构，它能在紧凑的外形尺寸下满足该交换机的端口数、供电与散热需求。我们表明，该交换机可用于实现单交换机数据中心与超大规模单体 GPU（massivescale singular GPUs）等新型计算系统。它还能大幅降低数据中心网络成本。总体而言，这是首个量化晶圆级交换机收益、并识别与应对其构建过程中独特挑战与机遇的工作。

## 英文关键词

waferscale integration; network switch; chiplets

## 中文关键词

晶圆级集成；网络交换机；芯粒

[返回 Session 3A](index.md) · [ISCA 2024 主页](../index.md)
