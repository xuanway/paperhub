---
title: "Triangel: A High-Performance, Accurate, Timely On-Chip Temporal Prefetcher"
description: "ISCA 2024 · Session 10A · Triangel：一种高性能、高准确、及时的片上时序预取器"
tags:
  - "ISCA2024"
  - "Memory Systems"
  - "Prefetching"
  - "Temporal Prefetching"
---

# Triangel: A High-Performance, Accurate, Timely On-Chip Temporal Prefetcher

**中文标题：** Triangel：一种高性能、高准确、及时的片上时序预取器

**所属 Session：** [Session 10A](index.md) · [ISCA 2024](../index.md)

**作者：** Sam Ainsworth, Lev Mukhanov

**来源：** ISCA 2024，pp. 1202–1216；[DOI](https://doi.org/10.1109/ISCA59077.2024.00090)

## 英文摘要

Temporal prefetching, where correlated pairs of addresses are logged and replayed on repeat accesses, has recently become viable in commercial designs. Arm's latest processors include Correlating Miss Chaining prefetchers, which store such patterns in a partition of the on-chip cache. However, the state-of-the-art on-chip temporal prefetcher in the literature, Triage, features some design inconsistencies and inaccuracies that pose challenges for practical implementation. We first examine and design fixes for these inconsistencies to produce an implementable baseline. We then introduce Triangel, a prefetcher that extends Triage with novel sampling-based methodologies to allow it to be aggressive and timely when the prefetcher is able to handle observed long-term patterns, and to avoid inaccurate prefetches when less able to do so. Triangel gives a 26.4% speed-up compared to a baseline system with a conventional stride prefetcher alone, compared with 9.3% for Triage at degree 1 and 14.2% at degree 4. At the same time Triangel only increases memory traffic by 10% relative to baseline, versus 28.5% for Triage.

## 中文摘要

时序预取（temporal prefetching）将相关的地址对记录下来并在重复访问时重放，近来已在商用设计中变得可行。Arm 最新的处理器包含关联缺失链接（Correlating Miss Chaining）预取器，它们将此类模式存储在片上缓存的一个分区中。然而，文献中最先进的片上时序预取器 Triage 存在一些设计不一致与不准确之处，给实际实现带来挑战。我们首先考察这些不一致之处并设计修正方案，以得到一个可实现的基础版本。随后我们提出 Triangel，该预取器在 Triage 基础上扩展了新颖的基于采样的方法，使预取器在能够处理所观测到的长期模式时表现得更激进、更及时，而在能力较弱时避免不准确的预取。与仅使用传统步长（stride）预取器的基准系统相比，Triangel 带来 26.4% 的加速，而 Triage 在度为 1 时为 9.3%、在度为 4 时为 14.2%。与此同时，Triangel 相对基准仅增加 10% 的内存流量，而 Triage 为 28.5%。

## 英文关键词

Memory Systems; Prefetching; Temporal Prefetching

## 中文关键词

存储系统；预取；时序预取

[返回 Session 10A](index.md) · [ISCA 2024 主页](../index.md)
