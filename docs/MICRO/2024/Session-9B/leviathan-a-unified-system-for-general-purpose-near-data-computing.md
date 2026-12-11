---
title: "Leviathan: A Unified System for General-Purpose Near-Data Computing"
description: "MICRO 2024 · Session 9B · Leviathan：面向通用近数据计算的统一系统"
tags:
  - "MICRO2024"
  - "Near-Data Computing"
  - "Data Locality"
  - "Cache Hierarchy"
---

# Leviathan: A Unified System for General-Purpose Near-Data Computing

**中文标题：** Leviathan：面向通用近数据计算的统一系统

**所属 Session：** [Session 9B](index.md) · [MICRO 2024](../index.md)

**作者：** Brian C. Schwedock, Nathan Beckmann

**来源：** MICRO 2024，pp. 1278–1294；[DOI](https://doi.org/10.1109/MICRO61859.2024.00095)

## 英文摘要

The rising cost of data movement poses a significant challenge to future computing systems. The call to arms for novel data-centric systems has spawned a wave of near-data computing (NDC) architectures that move compute closer to data. Despite large benefits promised by NDC, prior designs suffer from limited applicability and difficult programming. This paper identifies the commonalities and differences across NDC designs to develop Leviathan, a unified architecture and programming interface for near-cache NDC. We build a taxonomy of NDC and identify the key dimensions as what, where, and when to compute. Leviathan provides a simple reactive-programming interface and automatically executes actions near data at the right time and place. The ability to integrate multiple NDC paradigms makes Leviathan the only general-purpose system to support a variety of specialized NDC designs. Across a range of NDC-specialized applications, Leviathan improves performance by 1.5×–3.7× and reduces energy by 22%–77% vs. a baseline multicore, while adding only ≈6% area compared to the last-level cache.

## 中文摘要

数据移动成本的上升对未来计算系统构成重大挑战。面向新型数据中心（data-centric）系统的呼声催生了一批近数据计算（near-data computing，NDC）架构，将计算移近数据。尽管 NDC 承诺带来巨大收益，此前设计却受限于适用性有限与编程困难。本文梳理各类 NDC 设计的共性与差异，进而提出 Leviathan——面向近缓存 NDC 的统一架构与编程接口。我们构建了 NDC 的分类体系，并将关键维度归纳为“计算什么、在何处计算、何时计算”。Leviathan 提供简洁的响应式编程（reactive-programming）接口，并在恰当的时间与位置自动就近数据执行动作。由于能够整合多种 NDC 范式，Leviathan 成为唯一支持各类专用 NDC 设计的通用系统。在一系列面向 NDC 优化的应用中，Leviathan 相比基线多核系统性能提升 1.5×–3.7×、能耗降低 22%–77%，而相较末级缓存仅增加约 6% 的面积。

## 英文关键词

near-data computing; data-centric computing; data locality; cache hierarchy

## 中文关键词

近数据计算；以数据为中心的计算；数据局部性；缓存层次结构

[返回 Session 9B](index.md) · [MICRO 2024 主页](../index.md)
