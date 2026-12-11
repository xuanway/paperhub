---
title: "MegIS: High-Performance, Energy-Efficient, and Low-Cost Metagenomic Analysis with In-Storage Processing"
description: "ISCA 2024 · Session 6A · MegIS：基于存储内处理的高性能、高能效、低成本宏基因组分析"
tags:
  - "ISCA2024"
  - "Metagenomic Analysis"
  - "Storage"
  - "Near-Data Processing"
---

# MegIS: High-Performance, Energy-Efficient, and Low-Cost Metagenomic Analysis with In-Storage Processing

**中文标题：** MegIS：基于存储内处理的高性能、高能效、低成本宏基因组分析

**所属 Session：** [Session 6A](index.md) · [ISCA 2024](../index.md)

**作者：** Nika Mansouri Ghiasi, Mohammad Sadrosadati, Harun Mustafa, Arvid Gollwitzer, Can Firtina, Julien Eudine, Haiyu Mao, Joel Lindegger, Meryem Banu Cavlak, Mohammed Alser, Jisung Park, Onur Mutlu

**来源：** ISCA 2024，pp. 660–677；[DOI](https://doi.org/10.1109/ISCA59077.2024.00054)

## 英文摘要

Metagenomics, the study of the genome sequences of diverse organisms in a common environment, has led to significant advances in many fields. Since the species present in a metagenomic sample are not known in advance, metagenomic analysis commonly involves the key tasks of determining the species present in a sample and their relative abundances. These tasks require searching large metagenomic databases containing information on different species' genomes. Metagenomic analysis suffers from significant data movement overhead due to moving large amounts of low-reuse data from the storage system to the rest of the system. In-storage processing can be a fundamental solution for reducing this overhead. However, designing an in-storage processing system for metagenomics is challenging because existing approaches to metagenomic analysis cannot be directly implemented in storage effectively due to the hardware limitations of modern SSDs. We propose MegIS, the first in-storage processing system designed to significantly reduce the data movement overhead of the end-to-end metagenomic analysis pipeline. MegIS is enabled by our lightweight design that effectively leverages and orchestrates processing inside and outside the storage system. Through our detailed analysis of the end-to-end metagenomic analysis pipeline and careful hardware/software co-design, we address in-storage processing challenges for metagenomics via specialized and efficient 1) task partitioning, 2) data/computation flow coordination, 3) storage technology-aware algorithmic optimizations, 4) data mapping, and 5) lightweight in-storage accelerators. MegIS's design is flexible, capable of supporting different types of metagenomic input datasets, and can be integrated into various metagenomic analysis pipelines. Our evaluation shows that MegIS outperforms the state-of-the-art performance- and accuracy-optimized software metagenomic tools by 2.7×–37.2× and 6.9×–100.2×, respectively, while matching the accuracy of the accuracy-optimized tool. MegIS achieves 1.5×–5.1× speed-up compared to the state-of-the-art metagenomic hardware-accelerated (using processing-in-memory) tool, while achieving significantly higher accuracy.

## 中文摘要

宏基因组学（metagenomics）研究同一环境中多种不同生物的基因组序列，已在众多领域带来了显著进展。由于宏基因组样本中存在的物种无法预先得知，宏基因组分析通常涉及两项关键任务：确定样本中存在哪些物种，以及确定它们的相对丰度（relative abundances）。这些任务需要搜索包含不同物种基因组信息的大型宏基因组数据库。由于需要将大量低重用率（low-reuse）的数据从存储系统搬运到系统的其余部分，宏基因组分析承受着显著的数据搬运开销。存储内处理（in-storage processing）可以作为降低这一开销的根本性解决方案。然而，为宏基因组学设计存储内处理系统颇具挑战，因为受现代 SSD 的硬件限制，现有的宏基因组分析方法无法在存储内部被有效地直接实现。我们提出 MegIS，这是首个旨在显著降低端到端宏基因组分析流水线（pipeline）数据搬运开销的存储内处理系统。MegIS 依托我们轻量级的设计得以实现，该设计有效地利用并编排了存储系统内部与外部的处理。通过对端到端宏基因组分析流水线的细致分析以及精心的软硬件协同设计（hardware/software co-design），我们通过专门且高效的以下五个方面来应对宏基因组学中的存储内处理挑战：1）任务划分（task partitioning）；2）数据/计算流协同（data/computation flow coordination）；3）感知存储技术的算法优化（storage technology-aware algorithmic optimizations）；4）数据映射（data mapping）；5）轻量级存储内加速器（lightweight in-storage accelerators）。MegIS 的设计具有灵活性，能够支持不同类型的宏基因组输入数据集，并可集成到各种宏基因组分析流水线中。我们的评估表明，MegIS 相较最先进的以性能为优化目标的软件宏基因组工具与以精度为优化目标的软件宏基因组工具，分别取得 2.7×–37.2× 与 6.9×–100.2× 的性能领先，同时其精度与精度优化工具相当。相较最先进的宏基因组硬件加速（采用存内计算）工具，MegIS 实现了 1.5×–5.1× 的加速，同时取得了显著更高的精度。

## 英文关键词

Metagenomic Analysis; Storage; Near-Data Processing

## 中文关键词

宏基因组分析；存储；近数据处理

[返回 Session 6A](index.md) · [ISCA 2024 主页](../index.md)
