---
title: "PIFS-Rec: Process-In-Fabric-Switch for Large-Scale Recommendation System Inferences"
description: "MICRO 2024 · Session 4C · PIFS-Rec：面向大规模推荐系统推理的交换结构内处理"
tags:
  - "MICRO2024"
  - "Recommendation System"
  - "CXL"
  - "Memory Pooling"
---

# PIFS-Rec: Process-In-Fabric-Switch for Large-Scale Recommendation System Inferences

**中文标题：** PIFS-Rec：面向大规模推荐系统推理的交换结构内处理

**所属 Session：** [Session 4C](index.md) · [MICRO 2024](../index.md)

**作者：** Pingyi Huo, Anusha Devulapally, Hasan Al Maruf, Minseo Park, Krishnakumar Nair, Meena Arunachalam, Gulsum Gudukbay Akbulut, Mahmut Taylan Kandemir, Vijaykrishnan Narayanan

**来源：** MICRO 2024，pp. 612–626；[DOI](https://doi.org/10.1109/MICRO61859.2024.00052)

## 英文摘要

Deep Learning Recommendation Models (DLRMs) have become increasingly popular and prevalent in today's datacenters, consuming most of the AI inference cycles. The performance of DLRMs is heavily influenced by available bandwidth due to their large vector sizes in embedding tables and concurrent accesses. To achieve substantial improvements over existing solutions, novel approaches towards DLRM optimization are needed, especially, in the context of emerging interconnect technologies like CXL. This study delves into exploring CXL-enabled systems, implementing a process-in-fabric-switch (PIFS) solution to accelerate DLRMs while optimizing their memory and bandwidth scalability. We present an in-depth characterization of industry-scale DLRM workloads running on CXL-ready systems, identifying the predominant bottlenecks in existing CXL systems. We, therefore, propose PIFS-Rec, a PIFS-based scheme that implements near-data processing through downstream ports of the fabric switch. PIFS-Rec achieves a latency that is 3.89× lower than Pond, an industry-standard CXL-based system, and also outperforms BEACON, a state-of-the-art scheme, by 2.03×.

## 中文摘要

深度学习推荐模型（DLRM）在当今数据中心日益普及，消耗了大部分 AI 推理周期。由于嵌入表向量规模庞大且存在并发访问，DLRM 性能深受可用带宽影响。为了相较现有方案取得实质性提升，需要新的 DLRM 优化途径，尤其是在 CXL 等新兴互连技术的背景下。本研究深入探索支持 CXL 的系统，实现一种交换结构内处理（process-in-fabric-switch，PIFS）方案，以加速 DLRM 并优化其内存与带宽可扩展性。我们对运行在 CXL 就绪系统上的工业级 DLRM 工作负载进行了深入刻画，识别出既有 CXL 系统中的主要瓶颈；据此，我们提出 PIFS-Rec——一种基于 PIFS 的方案，通过交换结构的下行端口实现近数据处理。PIFS-Rec 的时延比业界标准的 CXL 系统 Pond 低 3.89×，并且比最先进方案 BEACON 优 2.03×。

## 英文关键词

Recommendation System; Compute eXpress Link; Software-Hardware Co-design; Memory Pooling

## 中文关键词

推荐系统；Compute eXpress Link；软硬件协同设计；内存池化

[返回 Session 4C](index.md) · [MICRO 2024 主页](../index.md)
