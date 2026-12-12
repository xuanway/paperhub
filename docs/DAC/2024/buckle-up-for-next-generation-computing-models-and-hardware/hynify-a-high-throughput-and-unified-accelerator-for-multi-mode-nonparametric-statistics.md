---
title: "Hynify: A High-throughput and Unified Accelerator for Multi-Mode Nonparametric Statistics"
description: "DAC 2024 · Buckle Up for Next Generation Computing Models and Hardware · Hynify：面向多模式非参数统计的高吞吐统一加速器"
tags:
  - "DAC2024"
  - "Nonparametric Statistics"
  - "Rank-Based Operations"
  - "Unified Accelerator"
---

# Hynify: A High-throughput and Unified Accelerator for Multi-Mode Nonparametric Statistics

**中文标题：** Hynify：面向多模式非参数统计的高吞吐统一加速器

**所属 Session：** [Buckle Up for Next Generation Computing Models and Hardware](index.md) · [DAC 2024](../index.md)

**作者：** Kaihong Huang, Dian Shen, Zhaoyang Wang, Juntao Yang, Beilun Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a90；[DOI](https://doi.org/10.1145/3649329.3655919)

## 英文摘要

Nonparametric statistics methods are a class of robust and potent machine learning operators, which are widely used in various domains such as finance, medicine, and computer science. Such methods deliver an accurate estimation without an assumed data distribution. Moreover, they can handle discrete data with various data sources. Despite their desirable features, the calculation of large-scale nonparametric statistics is both compute- and memoryintensive, and the performance overhead hinders them from widespread usage. This paper identifies that the key performance bottleneck lies in the rank-based operations which are intensively involved in variants of nonparametric statistics methods. These rank-based operations can thereby be fully accelerated and structurally reused among diverse statistics. We then introduce Hynify, a high-throughput and unified accelerator that facilitates a rich set of nonparametric statistics. To ensure comprehensiveness, we capture three primary computational paradigms of nonparametric statistical methods, namely, aggregation, pair-wise rank, and concordance, with the right architecture designs. To improve throughput, Hynify exploits fine-grained computation and pipelining for increased performance. We implement Hynify in FPGA demonstration and representative experimental results demonstrate that Hynify delivers up to 160x/21x throughput improvement over GPU and 64-core CPU, respectively, while achieving up to 781×/62× energy efficiency improvement.

## 中文摘要

非参数统计方法是一类鲁棒而强大的机器学习算子，广泛应用于金融、医学和计算机科学等各个领域。此类方法无需假定数据分布即可给出准确的估计。此外，它们能够处理来自多种数据源的离散数据。尽管具备这些优良特性，大规模非参数统计的计算既是计算密集型的，也是内存密集型的，其性能开销阻碍了它们的广泛使用。本文指出，关键的性能瓶颈在于基于秩（rank-based）的运算，这类运算在各类非参数统计方法的变体中大量涉及。因此，这些基于秩的运算可以被充分加速，并在不同统计方法之间进行结构化复用。随后我们介绍 Hynify，一个支持丰富非参数统计方法的高吞吐统一加速器。为确保全面性，我们通过恰当的架构设计，覆盖了非参数统计方法的三种主要计算范式，即聚合（aggregation）、成对秩（pair-wise rank）与一致性（concordance）。为提升吞吐量，Hynify 利用细粒度计算与流水线来提升性能。我们在 FPGA 上实现了 Hynify 演示，代表性实验结果表明，Hynify 相较 GPU 与 64 核 CPU 分别带来高达 160x/21x 的吞吐提升，同时实现高达 781×/62× 的能效提升。

## 英文关键词

Nonparametric Statistics ; Rank-Based Operations ; Unified Accelerator ; FPGA ; Energy Efficiency

## 中文关键词

非参数统计；基于秩的运算；统一加速器；FPGA；能效

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
