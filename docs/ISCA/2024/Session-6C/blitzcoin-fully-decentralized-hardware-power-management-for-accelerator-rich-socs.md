---
title: "BlitzCoin: Fully Decentralized Hardware Power Management for Accelerator-Rich SoCs"
description: "ISCA 2024 · Session 6C · BlitzCoin：面向加速器密集型 SoC 的全去中心化硬件功耗管理"
tags:
  - "ISCA2024"
  - "Power Management"
  - "Manycore"
  - "SoC"
---

# BlitzCoin: Fully Decentralized Hardware Power Management for Accelerator-Rich SoCs

**中文标题：** BlitzCoin：面向加速器密集型 SoC 的全去中心化硬件功耗管理

**所属 Session：** [Session 6C](index.md) · [ISCA 2024](../index.md)

**作者：** Martin Cochet, Karthik Swaminathan, Erik Loscalzo, Joseph Zuckerman, Maico Cassel Dos Santos, Davide Giri, Alper Buyuktosunoglu, Tianyu Jia, David Brooks, Gu-Yeon Wei, Kenneth Shepard, Luca P. Carloni, Pradip Bose

**来源：** ISCA 2024，pp. 801–817；[DOI](https://doi.org/10.1109/ISCA59077.2024.00063)

## 英文摘要

On-chip power-management techniques have evolved over several processor generations. However, response time and scalability constraints have made it difficult to translate existing power-management strategies to current or next-generation System-on-Chip (SoC) architectures, which are expected to comprise tens to hundreds of cores and accelerators. In this work we present BlitzCoin, a fully decentralized hardware power-management strategy for large, accelerator-rich SoCs, coupled with optimized unified voltage and frequency regulation. We evaluated BlitzCoin through RTL simulations of multiple SoCs targeted toward different application domains. The results are further validated through silicon measurements of a fabricated 12 nm many-accelerator SoC that includes BlitzCoin. Our evaluations show that BlitzCoin is markedly faster, with 8× to 12× lower response times, which provides 25%-34% throughput improvement and allows for scaling to 7× to 13× larger SoCs compared to state-of-the-art centralized power-management strategies, all with an area overhead of <1%.

## 中文摘要

片上功耗管理技术已经历了数代处理器的演进。然而，响应时间与可扩展性方面的约束使得难以将已有的功耗管理策略迁移到当前或下一代的片上系统（SoC）体系结构上，而这些 SoC 预计将包含数十至数百个核心与加速器。本文提出 BlitzCoin，这是一种面向大型、加速器密集型 SoC 的全去中心化硬件功耗管理策略，并与优化的统一电压与频率调节相结合。我们通过对多个面向不同应用领域的 SoC 进行 RTL 仿真来评估 BlitzCoin。这些结果还通过一款已流片的、包含 BlitzCoin 的 12 nm 多加速器 SoC 的硅测量得到进一步验证。我们的评估表明，与最先进的集中式功耗管理策略相比，BlitzCoin 明显更快，响应时间降低 8× 至 12×，由此带来 25%–34% 的吞吐量提升，并支持扩展到规模大 7× 至 13× 的 SoC，而所有这些的面积开销小于 1%。

## 英文关键词

（原文未给出关键词）

## 中文关键词

片上功耗管理；去中心化功耗控制；片上系统（SoC）；加速器；电压与频率调节

[返回 Session 6C](index.md) · [ISCA 2024 主页](../index.md)
