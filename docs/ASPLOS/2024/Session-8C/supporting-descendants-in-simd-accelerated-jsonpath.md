---
title: "Supporting Descendants in SIMD-Accelerated JSONPath"
description: "ASPLOS 2024 · Session 8C · 在 SIMD 加速的 JSONPath 中支持后代轴"
tags:
  - "ASPLOS2024"
  - "json"
  - "jsonpath"
  - "simd"
---

# Supporting Descendants in SIMD-Accelerated JSONPath

**中文标题：** 在 SIMD 加速的 JSONPath 中支持后代轴

**所属 Session：** [Session 8C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Mateusz Gienieczko, Filip Murlak, Charles Paperman

**来源：** ASPLOS 2024 第 4 卷，pp. 338–361；[DOI](https://doi.org/10.1145/3623278.3624754)

## 英文摘要

Harnessing the power of SIMD can bring tremendous performance gains in data processing. In querying streamed JSON data, the state of the art leverages SIMD to fast forward significant portions of the document. However, it does not provide support for descendant, which excludes many real-life queries and makes formulating many others hard. In this work, we aim to change this: we consider the fragment of JSONPath that supports child, descendant, wildcard, and labels. We propose a modular approach based on novel depth-stack automata that process a stream of events produced by a state-driven classifier, allowing fast forwarding parts of the input document irrelevant at the current stage of the computation. We implement our solution in Rust and compare it with the state of the art, confirming that our approach allows supporting descendants without sacrificing performance, and that reformulating natural queries using descendants brings impressive performance gains in many cases. KEYWORDS json, jsonpath, simd, query language, data management

## 中文摘要

利用 SIMD 的强大能力可以为数据处理带来巨大的性能提升。在查询流式 JSON 数据时，最先进的技术借助 SIMD 快速跳过文档中的大段内容。然而，它并不支持后代轴（descendant），这既排除了许多现实中的查询，也使构造许多其他查询变得困难。在本工作中，我们旨在改变这一现状：我们考虑 JSONPath 中支持 child、descendant、通配符和标签的片段。我们提出一种基于新型深度栈自动机的模块化方法，这些自动机处理由状态驱动分类器产生的事件流，从而可以快速跳过输入文档中在当前计算阶段不相关的部分。我们用 Rust 实现了我们的方案并与最先进的技术进行比较，证实我们的方法能够在不牺牲性能的前提下支持后代轴，并且用后代轴改写自然查询在许多情况下带来了令人印象深刻的性能提升。

## 英文关键词

json ; jsonpath ; simd ; query language ; data management

## 中文关键词

json；jsonpath；SIMD；查询语言；数据管理

[返回 Session 8C](index.md) · [ASPLOS 2024 主页](../index.md)