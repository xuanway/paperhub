---
title: "LSGraph: A Locality-centric High-performance Streaming Graph Engine"
description: "EuroSys 2024 · Session A · LSGraph：面向局部性的高性能流式图引擎"
tags:
  - "EuroSys2024"
  - "Streaming graph"
  - "Graph engine"
  - "Graph update"
---

# LSGraph: A Locality-centric High-performance Streaming Graph Engine

**中文标题：** LSGraph：面向局部性的高性能流式图引擎

**所属 Session：** [Session A](index.md) · [EuroSys 2024](../index.md)

**作者：** Hao Qi, Yiyang Wu（Huazhong University of Science and Technology）；Ligang He（University of Warwick）；Yu Zhang, Kang Luo, Minzhi Cai, Hai Jin（Huazhong University of Science and Technology）；Zhan Zhang（Zhejiang Lab, China）；Jin Zhao（Huazhong University of Science and Technology）

**来源：** EuroSys 2024，pp. 33–49；[DOI](https://doi.org/10.1145/3627703.3650076)

## 英文摘要

Streaming graph has been broadly employed across various application domains. It involves updating edges to the graph and then performing analytics on the updated graph. However, existing solutions either suffer from poor data locality and high computation complexity for streaming graph analytics, or need high overhead to search and move graph data to ensure ordered neighbors during streaming graph update. This paper presents a novel locality-centric streaming graph engine, called LSGraph, to enable efficient both graph analytics and graph update. The main novelty of this engine is a differ en ti ated hierarchical indexed streaming graph representation approach to achieve efficient data search and movement for graph update and also maintain data locality and ordered neighbors for efficient graph analytics simultaneously. Besides, a locality-aware streaming graph data update mechanism is also proposed to efficiently regulate the distance of data movement, minimizing the overhead of memory access during graph update. We have implemented LSGraph and conducted a systematic evaluation on both real-world and synthetic datasets. Compared with three cutting-edge streaming graph engines, i.e., Terrace, Aspen, and PaC-tree, LSGraph achieves 2.98× -81.08×, 1.46× -12.56×, and 1.26× -10.31× speedups during graph update, while obtaining 1.02× -4.28×, 1.58× -3.55×, and 1.20× -2.72× speedups during graph analytics, respectively.

## 中文摘要

流式图已被广泛应用于各类应用领域，其处理过程包括向图中更新边，再对更新后的图执行分析。然而，现有方案要么在图分析时受制于数据局部性差与计算复杂度高，要么在图更新时为保证邻居有序而搜索和搬移图数据，付出高昂开销。本文提出一种新颖的、以局部性为中心的流式图引擎 LSGraph，使图分析与图更新都能高效进行。该引擎的核心创新是一种差异化分层索引的流式图表示方法：它既能为图更新实现高效的数据检索与搬移，又能同时维持数据局部性与有序邻居，从而支撑高效的图分析。此外，本文还提出一种局部性感知的流式图数据更新机制，可有效调控数据搬移的距离，把图更新期间的访存开销降至最低。作者实现了 LSGraph 并在真实与合成数据集上开展了系统性评估。与三种前沿流式图引擎 Terrace、Aspen 和 PaC-tree 相比，LSGraph 在图更新阶段分别取得 2.98×–81.08×、1.46×–12.56×、1.26×–10.31× 的加速，在图分析阶段分别取得 1.02×–4.28×、1.58×–3.55×、1.20×–2.72× 的加速。

## 英文关键词

Streaming graph; Graph engine; Graph update; Graph analytics; Data locality

## 中文关键词

流式图；图引擎；图更新；图分析；数据局部性

## 代码与研究制品

- 代码仓库：[https://github.com/CGCL-codes/LSGraph](https://github.com/CGCL-codes/LSGraph)

以上入口来自论文正文或 Artifact 附录。

[返回 Session A](index.md) · [EuroSys 2024 主页](../index.md)
