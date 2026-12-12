---
title: "CSSTs: A Dynamic Data Structure for Partial Orders in Concurrent Execution Analysis"
description: "ASPLOS 2024 · Session 6A · CSSTs：并发执行分析中偏序的动态数据结构"
tags:
  - "ASPLOS2024"
  - "concurrency"
  - "happens-before"
  - "vector clocks"
---

# CSSTs: A Dynamic Data Structure for Partial Orders in Concurrent Execution Analysis

**中文标题：** CSSTs：并发执行分析中偏序的动态数据结构

**所属 Session：** [Session 6A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hünkar Can Tunç, Ameya Prashant Deshmukh, Berk Cirisci, Constantin Enea, Andreas Pavlogiannis

**来源：** ASPLOS 2024 第 3 卷，pp. 223–238；[DOI](https://doi.org/10.1145/3620666.3651358)

## 英文摘要

Dynamic analyses are a standard approach to analyzing and testing concurrent programs. Such techniques observe program traces σ and analyze them to infer the presence or absence of bugs. At its core, each analysis maintains a partial order P that represents order dependencies between the events of σ . Naturally, the scalability of the analysis largely depends on maintaining P efficiently. The standard data structure for this task has thus far been Vector Clocks. These, however, are slow for analyses that follow a non-streaming style, costing O(n) time for inserting (and propagating) each new ordering in P, where n is the size of σ, while they cannot handle the deletion of existing orderings. In this paper we develop Collective Sparse Segment Trees (CSSTs), a simple but elegant data structure for maintaining a partial order P. CSSTs thrive when the width k of P is much smaller than the size n of its domain, allowing inserting, deleting, and querying for orderings in P to run in O(log n) time. For a concurrent trace, k normally equals the number of its threads, and is orders of magnitude smaller than its size n, making CSSTs fitting for this setting. Our experiments confirm that CSSTs are the best data structure currently to handle a range of dynamic analyses from existing literature.

## 中文摘要

动态分析是分析与测试并发程序的标准方法。此类技术观察程序轨迹 σ 并对其进行分析，以推断缺陷存在与否。其核心在于，每项分析都维护一个偏序 P，表示轨迹 σ 中各事件之间的顺序依赖。自然，分析的可扩展性在很大程度上取决于能否高效地维护 P。迄今为止，用于该任务的标准数据结构是向量时钟。然而，对于采用非流式风格的分析，它们速度较慢，在 P 中插入（并传播）每个新定序的代价为 O(n) 时间，其中 n 是 σ 的大小；同时它们无法处理已有定序的删除。本文提出集体稀疏线段树（CSSTs），一种用于维护偏序 P 的简单而优雅的数据结构。当 P 的宽度 k 远小于其定义域大小 n 时，CSSTs 表现出色，可让 P 中定序的插入、删除与查询在 O(log n) 时间内完成。对于并发轨迹，k 通常等于其线程数，且比其大小 n 小若干个数量级，这使得 CSSTs 适用于这一场景。我们的实验证实，CSSTs 是目前处理既有文献中一系列动态分析的最佳数据结构。

## 英文关键词

concurrency ; happens-before ; vector clocks ; dynamic concurrency analyses ; dynamic reachability

## 中文关键词

并发；happens-before；向量时钟；动态并发分析；动态可达性

[返回 Session 6A](index.md) · [ASPLOS 2024 主页](../index.md)