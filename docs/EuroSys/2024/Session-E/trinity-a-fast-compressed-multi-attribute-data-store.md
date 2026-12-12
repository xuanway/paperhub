---
title: "Trinity: A Fast Compressed Multi-attribute Data Store"
description: "EuroSys 2024 · Session E · Trinity：一种快速压缩的多属性数据存储"
tags:
  - "EuroSys2024"
  - "Multi-attribute Data Store"
  - "Succinct Multi-dimensional Data Structure"
  - "Morton Code Generalization"
---

# Trinity: A Fast Compressed Multi-attribute Data Store

**中文标题：** Trinity：一种快速压缩的多属性数据存储

**所属 Session：** [Session E](index.md) · [EuroSys 2024](../index.md)

**作者：** Ziming Mao（UC Berkeley）；Kiran Srinivasan（NetApp）；Anurag Khandelwal（Yale University）

**来源：** EuroSys 2024，pp. 405–420；[DOI](https://doi.org/10.1145/3627703.3650072)

**获奖：** EuroSys 2024 **Best Student Paper Award**

## 英文摘要

With the proliferation of attribute-rich machine-generated data, emerging real-time monitoring, diagnosis, and visualization tools ingest and analyze such data across multiple attributes simultaneously. Due to the sheer volume of the data, applications need storage-efficient and performant data representations to analyze them efficiently. We presentT, a system that simultaneously facilitates query and storage efficiency across large volumes of multi-attribute records. T accomplishes this through a new dynamic, succinct, multi-dimensional data structure, MT. MT employs a combination of novel Morton code general ization, a multi-attribute query algorithm, and a self-indexed trie structure to achieve the above goals. Our evaluation ofT for real-world use-cases shows that compared to state-of-the-art systems, it supports (1) 7.2-59.6× faster multi-attribute searches, (2) storage footprint comparable to OLAP columnar stores and 4.8-15.1× lower than NoSQL stores and OLTP databases, and (3) point query throughput comparable to NoSQL stores and 1.7-52.5× higher than OLTP databases and OLAP columnar stores.

## 中文摘要

随着富含属性的机器生成数据的激增，新兴的实时监控、诊断与可视化工具会同时跨多个属性摄取并分析这类数据。由于数据量极其庞大，应用需要存储高效且性能良好的数据表示形式，才能高效地分析这些数据。我们提出 TRINITY，这是一个能够同时在大规模多属性记录上实现查询效率与存储效率的系统。TRINITY 通过一种新的动态、简洁的多维数据结构 MdTrie 来实现这一目标。MdTrie 结合了新颖的 Morton 码泛化方法、多属性查询算法以及自索引 trie 结构来达成上述目标。我们在真实用例上对 TRINITY 的评估表明，与最先进的系统相比，它支持：(1) 快 7.2-59.6× 的多属性搜索；(2) 存储占用与 OLAP 列式存储相当，且比 NoSQL 存储与 OLTP 数据库低 4.8-15.1×；(3) 点查询吞吐与 NoSQL 存储相当，且比 OLTP 数据库与 OLAP 列式存储高 1.7-52.5×。

## 英文关键词

Multi-attribute Data Store; Succinct Multi-dimensional Data Structure; Morton Code Generalization; Query and Storage Efficiency; Self-indexed Trie

## 中文关键词

多属性数据存储；简洁多维数据结构；Morton 码泛化；查询与存储效率；自索引 trie

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

## 代码与研究制品

- 代码仓库：[https://github.com/Trinitydata-store/Trinity](https://github.com/Trinitydata-store/Trinity)

以上入口来自论文正文或 Artifact 附录。

[返回 Session E](index.md) · [EuroSys 2024 主页](../index.md)
