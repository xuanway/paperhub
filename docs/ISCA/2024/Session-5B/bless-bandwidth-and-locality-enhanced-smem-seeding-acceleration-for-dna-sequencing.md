---
title: "BLESS: Bandwidth and Locality Enhanced SMEM Seeding Acceleration for DNA Sequencing"
description: "ISCA 2024 · Session 5B · BLESS：面向 DNA 测序的带宽与局部性增强的 SMEM 种子化加速技术"
tags:
  - "ISCA2024"
  - "Genomics"
  - "DNA Sequencing"
  - "Read Alignment"
---

# BLESS: Bandwidth and Locality Enhanced SMEM Seeding Acceleration for DNA Sequencing

**中文标题：** BLESS：面向 DNA 测序的带宽与局部性增强的 SMEM 种子化加速技术

**所属 Session：** [Session 5B](index.md) · [ISCA 2024](../index.md)

**作者：** Seunghee Han, Seungjae Moon, Teokkyu Suh, JaeHoon Heo, Joo-Young Kim

**来源：** ISCA 2024，pp. 582–596；[DOI](https://doi.org/10.1109/ISCA59077.2024.00049)

## 英文摘要

In an era marked by the pervasive spread of harmful viruses like COVID-19, the importance of DNA sequencing has grown significantly, given its crucial role in devising effective countermeasures. The seeding process, which aims to find locations of super-maximal exact matches (SMEM) between the DNA samples and reference genome for comparative analysis, has emerged as a major bottleneck due to its memory-intensive characteristics. The learned index approach has been developed that uses machine learning model to partially predict the location of the exact matches, which has effectively reduced the memory access. However, the lack of locality in the current in dexing structure and randomness at run-time of the seeding workload have constrained the memory bandwidth usage and have limited further performance advantage. In this paper, we propose BLESS, a bandwidth and locality enhanced SMEM seeding accelerator for learned-index-based DNA sequence alignment. BLESS is the first domain-specific seeding accelerator to maximize the potential hardware advantage of the learned index approach. We introduce coarse-fine (CF) block data structure, a novel memory mapping of seeding parameters to exploit spatial locality and increase effective bandwidth usage for any memory type, including high bandwidth memory (HBM). We also develop guaranteed search range update (GSRU) algorithm, a method that exploits caching in the search procedure to enable temporal locality and data reuse. Utilizing the CF block and GSRU algorithm, we develop a multi-core seeding accelerator using HBM with context switching and run-time scheduling for maximum core and memory bandwidth utilization. With these improvements, BLESS achieves 35.65× and 15.49× speed-up over the state-of-the-art seeding system BWA-MEME and ERT-ASIC, respectively, in raw system performance.

## 中文摘要

在以 COVID-19 等有害病毒广泛流行为标志的时代，鉴于 DNA 测序在制定有效应对措施方面所起的关键作用，其重要性已显著提升。种子化（seeding）过程旨在寻找 DNA 样本与参考基因组（reference genome）之间的超极大精确匹配（super-maximal exact matches, SMEM）的位置，以便进行比对分析；由于该过程具有内存访问密集的特性，它已成为一项主要的性能瓶颈。已有工作提出了学习型索引（learned index）方法，它使用机器学习模型来部分地预测精确匹配的位置，从而有效地减少了内存访问量。然而，当前索引结构中缺乏局部性，加之种子化负载在运行时的随机性，制约了内存带宽的利用，也限制了进一步的性能优势。本文提出 BLESS，一种面向基于学习型索引的 DNA 序列比对（DNA sequence alignment）的、带宽与局部性增强的 SMEM 种子化加速器。BLESS 是首个能够最大化学习型索引方法所蕴含的硬件优势潜力的领域专用种子化加速器。我们提出了粗-细（coarse-fine, CF）块数据结构，这是一种新颖的种子化参数内存映射方式，用于挖掘空间局部性（spatial locality），并为包括高带宽内存（high bandwidth memory, HBM）在内的任意内存类型提升有效带宽利用率。我们还设计了保证搜索范围更新（guaranteed search range update, GSRU）算法，该方法利用搜索过程中的缓存（caching）来实现时间局部性与数据重用。基于 CF 块与 GSRU 算法，我们开发了一款使用 HBM 的多核种子化加速器，并通过上下文切换（context switching）与运行时调度实现对核心利用率与内存带宽利用率的最大化。借助上述改进，BLESS 在原始系统性能上相较最先进的种子化系统 BWA-MEME 与 ERT-ASIC 分别取得了 35.65× 与 15.49× 的加速。

## 英文关键词

Genomics; DNA Sequencing; Read Alignment; SMEM Seeding; Data Locality; Hardware Accelerator; Software-Hardware Co-design

## 中文关键词

基因组学；DNA 测序；序列比对；SMEM 种子化；数据局部性；硬件加速器；软硬件协同设计

[返回 Session 5B](index.md) · [ISCA 2024 主页](../index.md)
