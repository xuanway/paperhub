---
title: "QUETZAL: Vector Acceleration Framework for Modern Genome Sequence Analysis Algorithms"
description: "ISCA 2024 · Session 5B · QUETZAL：面向现代基因组序列分析算法的向量加速框架"
tags:
  - "ISCA2024"
  - "Vector architecture"
  - "Genome Sequence Analysis"
  - "Flexible domain specific accelerator"
---

# QUETZAL: Vector Acceleration Framework for Modern Genome Sequence Analysis Algorithms

**中文标题：** QUETZAL：面向现代基因组序列分析算法的向量加速框架

**所属 Session：** [Session 5B](index.md) · [ISCA 2024](../index.md)

**作者：** Julian Pavon, Ivan Vargas Valdivieso, Carlos Rojas, Cesar Hernandez, Mehmet Aslan, Roger Figueras, Yichao Yuan, Joel Lindegger, Mohammed Alser, Francesc Moll, Santiago Marco-Sola, Oguz Ergin, Nishil Talati, Onur Mutlu, Osman Unsal, Mateo Valero, Adrian Cristal

**来源：** ISCA 2024，pp. 597–612；[DOI](https://doi.org/10.1109/ISCA59077.2024.00050)

## 英文摘要

Genome sequence analysis is fundamental to medical breakthroughs such as developing vaccines, enabling genome editing, and facilitating personalized medicine. The exponentially expanding sequencing datasets and complexity of sequencing algorithms necessitate performance enhancements. While the performance of software solutions is constrained by their underlying hardware platforms, the utility of fixed-function accelerators is restricted to only certain sequencing algorithms. This paper presents QUETZAL, the first general-purpose vector acceleration framework designed for high efficiency and broad applicability across a diverse set of genomics algorithms. While a commercial CPU's vector datapath is a promising candidate to exploit the data-level parallelism in genomics algorithms, our analysis finds that its performance is often limited due to long-latency scatter/gather memory instructions. QUETZAL introduces a hardware-software co-design comprising an accelerator micro-architecture closely integrated with the CPU's vector datapath, alongside novel vector instructions to fully capitalize on the proposed hardware. QUETZAL integrates a set of scratchpad-style buffers meticulously designed to minimize latency associated with scatter/gather instructions during the retrieval of input genome sequences data. QUETZAL supports both short and long reads, and different types of sequencing data formats. A combination of hardware and software techniques enables QUETZAL to reduce the latency of memory instructions, perform complex computation using a single instruction, and transform data representations at run-time, resulting in overall efficiency gain. QUETZAL significantly accelerates a vectorized CPU baseline on modern genome sequence analysis algorithms by 5.7×, while incurring a small area overhead of 1.4% post place-and-route at the 7nm technology node compared to an HPC ARM CPU.

## 中文摘要

基因组序列分析（genome sequence analysis）是诸如研发疫苗、实现基因组编辑以及推动个性化医疗等医学突破的基础。呈指数级扩张的测序数据集以及测序算法自身的复杂性，使得性能提升成为必需。软件解决方案的性能受制于其底层硬件平台，而固定功能加速器（fixed-function accelerators）的效用又仅限于某些特定的测序算法。本文提出 QUETZAL，这是首个为实现高能效以及跨各种基因组算法的广泛适用性而设计的通用向量加速框架（vector acceleration framework）。尽管商用 CPU 的向量数据通路（vector datapath）是挖掘基因组算法中数据级并行性（data-level parallelism）的一个有前景的候选方案，但我们的分析发现，其性能往往因高延迟的 scatter/gather 访存指令而受到限制。QUETZAL 提出了一种软硬件协同设计（hardware-software co-design），其中包含一个与 CPU 向量数据通路紧密集成的加速器微架构，以及用于充分挖掘所提出硬件潜力的新颖向量指令。QUETZAL 集成了一组精心设计的便签式（scratchpad-style）缓冲区，以最大程度地降低在读取输入基因组序列数据时与 scatter/gather 指令相关的延迟。QUETZAL 同时支持短读长与长读长（short and long reads），并支持不同类型的测序数据格式。硬件技术与软件技术的结合使 QUETZAL 能够降低访存指令的延迟、使用单条指令完成复杂计算，并在运行时转换数据表示（data representations），从而带来整体的效率提升。QUETZAL 在现代基因组序列分析算法上，将向量化的 CPU 基线显著加速 5.7×，同时在 7nm 工艺节点下经布局布线（post place-and-route）后，相较 HPC ARM CPU 仅引入 1.4% 的小幅面积开销。

## 英文关键词

Vector architecture; Genome Sequence Analysis; Flexible domain specific accelerator; CPU microarchitecture; Vector acceleration framework; Scratchpad memory

## 中文关键词

向量体系结构；基因组序列分析；灵活的领域专用加速器；CPU 微架构；向量加速框架；便签式存储器

[返回 Session 5B](index.md) · [ISCA 2024 主页](../index.md)
