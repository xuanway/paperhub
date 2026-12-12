---
title: "Reducing DRAM Latency via In-situ Temperature- and Process-Variation-Aware Timing Detection and Adaption"
description: "DAC 2024 · "Memory Is the Scribe of the Soul" Be It Volatile or Not · 通过原位温度与工艺偏差感知的时序检测与自适应降低 DRAM 延迟"
tags:
  - "DAC2024"
  - "DRAM"
  - "access latency"
  - "in-situ timing detection"
---

# Reducing DRAM Latency via In-situ Temperature- and Process-Variation-Aware Timing Detection and Adaption

**中文标题：** 通过原位温度与工艺偏差感知的时序检测与自适应降低 DRAM 延迟

**所属 Session：** ["Memory Is the Scribe of the Soul" Be It Volatile or Not](index.md) · [DAC 2024](../index.md)

**作者：** Yuxuan Qin, Chuxiong Lin, Shi Xu, Mingche Lai, Zhang Luo, Weifeng He

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a66；[DOI](https://doi.org/10.1145/3649329.3656228)

## 英文摘要

Long DRAM access latency has a significant impact on modern system performance. However, the improvement of DRAM access latency is limited, as the DRAM vendors reserve considerable timing margins against seldom worst-case conditions. To mitigate such pessimistic timing margins, we propose a temperature- and process-variation-aware timing detection and adaption DRAM (TPDA-DRAM) architecture. It equips in-situ cross-coupled detectors to monitor the voltage difference between bitline pairs, enabling estimation of timing margins caused by process and temperature variations. Moreover, TPDA-DRAM incorporates two collaborative timing adaption schemes: 1) a processvariation-aware timing adaption scheme (PVA) that selectively accelerates the access to weak cells, and 2) a temperaturevariation-aware timing adaption scheme (TVA) that precisely adjusts timing parameters by adopting temperature information. Compared to prior art, the proposed detector reduces detection deviation by 54.8% and area overhead by 88.1%. e system-level evaluation in an eight-core system shows that TPDA-DRAM improves the average performance and energy efficiency by 20.5% and 15.0%, respectively.

## 中文摘要

DRAM 访问延迟过长对现代系统性能有显著影响。然而，DRAM 访问延迟的改善受到限制，因为 DRAM 厂商针对极少出现的最坏情形预留了相当可观的时序裕量。为缓解这种过于悲观的时序裕量，我们提出一种温度与工艺偏差感知的时序检测与自适应 DRAM（TPDA-DRAM）架构。它配备原位交叉耦合检测器来监测位线对之间的电压差，从而可估计由工艺与温度偏差导致的时序裕量。此外，TPDA-DRAM 集成了两种协同的时序自适应方案：1）工艺偏差感知的时序自适应方案（PVA），可选择性地加快对弱单元的访问；2）温度偏差感知的时序自适应方案（TVA），通过采用温度信息精确调整时序参数。与已有工作相比，所提出的检测器将检测偏差降低 54.8%，面积开销降低 88.1%。在八核系统中的系统级评估表明，TPDA-DRAM 将平均性能与能效分别提升 20.5% 和 15.0%。

## 英文关键词

DRAM ; access latency ; in-situ timing detection ; adaptive timing ; overdrive

## 中文关键词

DRAM；访问延迟；原位时序检测；自适应时序；过驱动

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
