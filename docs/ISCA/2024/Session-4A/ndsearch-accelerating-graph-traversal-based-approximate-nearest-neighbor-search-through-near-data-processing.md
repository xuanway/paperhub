---
title: "NDSEARCH: Accelerating Graph-Traversal-Based Approximate Nearest Neighbor Search through Near Data Processing"
description: "ISCA 2024 · Session 4A · NDSEARCH：通过近数据处理加速基于图遍历的近似最近邻搜索"
tags:
  - "ISCA2024"
  - "Near Data Processing"
  - "Approximate Nearest Neighbor Search"
  - "Hardware/Software Co-Design"
---

# NDSEARCH: Accelerating Graph-Traversal-Based Approximate Nearest Neighbor Search through Near Data Processing

**中文标题：** NDSEARCH：通过近数据处理加速基于图遍历的近似最近邻搜索

**所属 Session：** [Session 4A](index.md) · [ISCA 2024](../index.md)

**作者：** Yitu Wang, Shiyu Li, Qilin Zheng, Linghao Song, Zongwang Li, Andrew Chang, Hai lHelenr Li, Yiran Chen

**来源：** ISCA 2024，pp. 368–381；[DOI](https://doi.org/10.1109/ISCA59077.2024.00035)

## 英文摘要

Approximate nearest neighbor search (ANNS) is a key retrieval technique for vector database and many data center applications, such as person re-identification and recommendation systems. It is also fundamental to retrieval augmented generation (RAG) for large language models (LLM) now. Among all the ANNS algorithms, graph-traversal-based ANNS achieves the highest recall rate. However, as the size of dataset increases, the graph may require hundreds of gigabytes of memory, exceeding the main memory capacity of a single workstation node. Although we can do partitioning and use solid-state drive (SSD) as the backing storage, the limited SSD I/O bandwidth severely degrades the performance of the system. To address this challenge, we present NDSEARCH, a hardware-software co-designed near-data processing (NDP) solution for ANNS processing. NDSEARCH consists of a novel in-storage computing architecture, namely, SEARSSD, that supports the ANNS kernels and leverages logic unit (LUN)-level parallelism inside the NAND flash chips. NDSEARCH also includes a processing model that is customized for NDP and cooperates with SEARSSD. The processing model enables us to apply a two-level scheduling to improve the data locality and exploit the internal bandwidth in NDSEARCH, and a speculative searching mechanism to further accelerate the ANNS workload. Our results show that NDSEARCH improves the throughput by up to 31.7×, 14.6×, 7.4× 2.9× over CPU, GPU, a state-of-the-art SmartSSD-only design, and DeepStore, respectively. NDSEARCH also achieves two orders-of-magnitude higher energy efficiency than CPU and GPU.

## 中文摘要

近似最近邻搜索（Approximate Nearest Neighbor Search，ANNS）是向量数据库以及诸多数据中心应用（如行人重识别与推荐系统）的关键检索技术。它如今对面向大语言模型（LLM）的检索增强生成（RAG）而言也是基础性的。在所有 ANNS 算法中，基于图遍历的 ANNS 取得了最高的召回率。然而，随着数据集规模增大，图可能需要数百 GB 的内存，超出单个工作站节点的主存容量。尽管我们可以进行划分并将固态硬盘（SSD）用作后备存储，但有限的 SSD I/O 带宽会严重削弱系统性能。为应对这一挑战，我们提出 NDSEARCH，一种面向 ANNS 处理的软硬件协同设计的近数据处理（Near-Data Processing，NDP）方案。NDSEARCH 包含一种新颖的存储内计算架构，即 SEARSSD，它支持 ANNS 内核并利用 NAND 闪存芯片内部的逻辑单元（Logic Unit，LUN）级并行性。NDSEARCH 还包含一个为 NDP 定制并与 SEARSSD 协同的处理模型。该处理模型使我们能够施加两级调度以改善数据局部性并利用 NDSEARCH 的内部带宽，同时采用推测式搜索机制以进一步加速 ANNS 负载。我们的结果表明，NDSEARCH 相比 CPU、GPU、最先进的仅 SmartSSD 设计与 DeepStore，吞吐分别最高提升 31.7×、14.6×、7.4× 与 2.9×。NDSEARCH 在能效上还比 CPU 与 GPU 高出两个数量级。

## 英文关键词

Near Data Processing; Approximate Nearest Neighbor Search; Hardware/Software Co-Design

## 中文关键词

近数据处理；近似最近邻搜索；软硬件协同设计

[返回 Session 4A](index.md) · [ISCA 2024 主页](../index.md)
