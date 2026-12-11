---
title: "Enterprise-Class Cache Compression Design"
description: "HPCA 2024 · Industrial Track"
tags:
  - "HPCA2024"
  - "Industrial Track"
---

# Enterprise-Class Cache Compression Design

**作者：** Alper Buyuktosunoglu, David Trilla, Bulent Abali（IBM Research）；Deanna Berger, Craig Walters, Jang-Soo Lee（IBM Infrastructure）

**会议：** HPCA 2024，pp. 996–1011；[DOI](https://doi.org/10.1109/HPCA57654.2024.00080)

---

## 中文标题

企业级缓存压缩设计

## 英文摘要

Larger cache sizes closer to processor cores increase processing efficiency, but physical limitations restrict cache sizes at a given latency. Effective cache capacity can be expanded via the inline compression of data as it enters a lower level cache. Using the IBM Telum® processor cache hierarchy as a comparative baseline, this paper presents a custom compression scheme designed for small, line-sized data blocks, examines optimal compressor/decompressor placement, solutions to common compression drawbacks, and proposes a tiered design blueprint to facilitate product integration. The impact of compression and prediction-assisted adaptive compression on effective cache capacity, hit rate and access latency across several typical industry workloads is explored.

## 中文摘要

更靠近处理器核心的更大缓存可提升处理效率，但在给定时延下物理限制会约束缓存尺寸。通过在数据进入较低层级缓存时进行在线压缩，可扩展有效缓存容量。本文以 IBM Telum® 处理器的缓存层次为对照基线，提出一种为小型、行尺寸数据块量身定制的压缩方案，考察压缩器/解压器的优化放置位置、常见压缩缺点的解决方案，并提出一份分层设计蓝图以促进产品集成。文中探讨了压缩以及预测辅助的自适应压缩，在若干典型行业工作负载上对有效缓存容量、命中率与访问时延的影响。

## 英文关键词

cache compression; inline compression; compressor placement; adaptive compression; hit rate

## 中文关键词

缓存压缩；在线压缩；压缩器放置；自适应压缩；命中率

[返回 Session 9](index.md) · [HPCA 2024 主页](../index.md)
