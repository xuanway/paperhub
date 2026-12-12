---
title: "Performance-driven Analog Routing via Heterogeneous 3DGNN and Potential Relaxation"
description: "DAC 2024 · Analog Design Verification and Layout Synthesis Rethought · 通过异构 3DGNN 与势松弛实现性能驱动的模拟布线"
tags:
  - "DAC2024"
  - "Analog Routing"
  - "Heterogeneous 3DGNN"
  - "Potential Relaxation"
---

# Performance-driven Analog Routing via Heterogeneous 3DGNN and Potential Relaxation

**中文标题：** 通过异构 3DGNN 与势松弛实现性能驱动的模拟布线

**所属 Session：** [Analog Design Verification and Layout Synthesis Rethought](index.md) · [DAC 2024](../index.md)

**作者：** Peng Xu, Guojin Chen, Keren Zhu, Tinghuan Chen, Tsung-Yi Ho, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a135；[DOI](https://doi.org/10.1145/3649329.3658480)

## 英文摘要

Analog routing is crucial for performance optimization in analog circuit design, but conventionally takes significant development time and requires design expertise. Recent research has attempted to use machine learning (ML) to generate guidance to preserve circuit performance after analog routing. These methods face challenges such as expensive data acquisition and biased guidance. This paper presents AnalogFold, a new paradigm of analog routing that leverages ML to provide performance-oriented routing guidance. Our approach learns performance-driven routing guidance and uses it to help automatic routers for performance-driven routing optimization. We propose to use a 3DGNN that incorporates cost-aware distance to make accurate predictions on post-layout performance. A poolassisted potential relaxation process derives the effective routing guidance. The experimental results on multiple benchmarks under the TSMC 40nm technology node demonstrate the superiority of the proposed framework compared to the cutting-edge works.

## 中文摘要

模拟布线对于模拟电路设计中的性能优化至关重要，但传统上它需要很长的开发时间并依赖设计专业知识。近期研究尝试使用机器学习（ML）来生成指导，以在模拟布线后保持电路性能。这些方法面临数据采集代价高昂与指导存在偏差等挑战。本文提出 AnalogFold，一种模拟布线的新范式，它利用 ML 提供面向性能的布线指导。我们的方法学习性能驱动的布线指导，并用其帮助自动布线器进行性能驱动的布线优化。我们提出使用一种引入代价感知距离（cost-aware distance）的 3DGNN 来对布局后性能进行准确预测。一个池辅助（pool-assisted）的势松弛过程导出有效的布线指导。在 TSMC 40nm 工艺节点下的多个基准上的实验结果表明，所提框架相较前沿工作具有优越性。

## 英文关键词

Analog Routing ; Heterogeneous 3DGNN ; Potential Relaxation ; Post-Layout Performance ; Machine Learning Guidance

## 中文关键词

模拟布线；异构 3DGNN；势松弛；布局后性能；机器学习指导

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
