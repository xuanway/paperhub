---
title: "FLOWS: Balanced MRC Profiling for Heterogeneous Object-Size Cache"
description: "EuroSys 2024 · Session E · FLOWS：面向异构对象大小缓存的均衡 MRC 剖析"
tags:
  - "EuroSys2024"
  - "MRC profiling"
  - "object cache"
  - "cache optimization"
---

# FLOWS: Balanced MRC Profiling for Heterogeneous Object-Size Cache

**中文标题：** FLOWS：面向异构对象大小缓存的均衡 MRC 剖析

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Xiaojun Guo（Huazhong University of Science and Technology,Tencent Inc）；Hua Wang, Ke Zhou（Huazhong University of Science and Technology）；Hong Jiang（University of Texas at Arlington）；Yaodong Han, Guangjie Xing（Huazhong University of Science and Technology）

**来源：** EuroSys 2024，pp. 421–440；[DOI](https://doi.org/10.1145/3627703.3650078)

## 英文摘要

While Miss Ratio Curve (MRC) profiling methods based on spatial sampling are effective in modeling cache behaviors, previous MRC studies lack in-depth analysis of profiling errors and primarily target homogeneous object-size scenarios. This has caused imbalanced errors of existing MRC approaches when employed in heterogeneous object-size caches. For instance, in CDN traces, the error of the Byte Miss Ratio Curve (BMRC) could be two orders of magnitude larger than that of the Object Miss Ratio Curve (OMRC). In this paper, we reveal an important insight from our experimental analysis, namely, the source of profiling inaccuracy is twofold, the "imbalanced requests" and the heterogeneous object-size distribution. To this end, we propose FLOWS, aF ilteredLO w-varianceW eightedS ampling approach, to address the root causes of the problem by combining a Cache Filter, designed to balance sampled requests, with a Weighted Sampling technique, designed to reduce byte-level estimation error. FLOWS constructs a more accurate MRC for traces with heterogeneous content popularity and object sizes. Evaluation on real-world traces demonstrates that FLOWS reduces the error of the BMRC and OMRC profiling by 16× and 3×, respectively, compared with state-of-the-art approaches. Additionally, FLOWS enables cache systems to effectively balance the Byte Hit Ratio (BHR) and Object Hit Ratio (OHR), achieving an improvement of up to 26.5% in overall hit rate compared to other methods.

## 中文摘要

尽管基于空间采样的缺失率曲线（MRC）剖析方法在建模缓存行为方面是有效的，但以往的 MRC 研究缺乏对剖析误差的深入分析，并且主要面向对象大小同质的场景。这导致现有的 MRC 方法在用于对象大小异构的缓存时会出现不均衡的误差。例如，在 CDN 追踪数据中，字节缺失率曲线（BMRC）的误差可能比对象缺失率曲线（OMRC）的误差大两个数量级。本文从实验分析中揭示了一个重要的洞见，即剖析不准确的根源有两方面：「不均衡的请求」以及异构的对象大小分布。为此，我们提出 FLOWS，一种过滤式低方差加权采样（Filtered Low-variance Weighted Sampling）方法，通过将一个旨在均衡采样请求的缓存过滤器（Cache Filter）与一种旨在降低字节级估计误差的加权采样技术相结合，来解决该问题的根本原因。FLOWS 可为内容热度与对象大小均呈现异构性的追踪数据构建更为准确的 MRC。在真实追踪数据上的评估表明，与最先进的方法相比，FLOWS 将 BMRC 与 OMRC 剖析的误差分别降低了 16× 与 3×。此外，FLOWS 使缓存系统能够有效地平衡字节命中率（BHR）与对象命中率（OHR），与其他方法相比，总体命中率最高提升了 26.5%。

## 英文关键词

MRC profiling; object cache; cache optimization

## 中文关键词

MRC 剖析；对象缓存；缓存优化

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
