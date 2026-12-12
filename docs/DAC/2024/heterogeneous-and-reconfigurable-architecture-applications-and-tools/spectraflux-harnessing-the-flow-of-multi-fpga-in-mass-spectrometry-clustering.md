---
title: "SpectraFlux: Harnessing the Flow of Multi-FPGA in Mass Spectrometry Clustering"
description: "DAC 2024 · Heterogeneous and Reconfigurable Architecture: Applications and Tools · SpectraFlux：在质谱聚类中驾驭多 FPGA 的数据流"
tags:
  - "DAC2024"
  - "Multi-FPGA design"
  - "Mass Spectrum Clustering"
  - "HD Computing"
---

# SpectraFlux: Harnessing the Flow of Multi-FPGA in Mass Spectrometry Clustering

**中文标题：** SpectraFlux：在质谱聚类中驾驭多 FPGA 的数据流

**所属 Session：** [Heterogeneous and Reconfigurable Architecture: Applications and Tools](index.md) · [DAC 2024](../index.md)

**作者：** Tianqi Zhang, Neha Prakriya, Sumukh Pinge, Jason Cong, Tajana Rosing

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a56；[DOI](https://doi.org/10.1145/3649329.3657354)

## 英文摘要

The identification and quantification of proteins through mass spectrometry (MS) are foundational to proteomics, offering insights into biological systems and disease states. However, current clustering tools struggle to process large-scale datasets. We propose SpectraFlux, a multiple FPGA-based architecture for accelerated mass spectrum clustering that outperforms existing CPU, GPU, and FPGA designs. It employs heterogeneous clustering kernels for adaptive bucket size management and optimizes memory usage by distinguishing between on-chip and high-bandwidth memory (HBM) storage solutions. SpectraFlux is built upon the TAPA-CS framework, which automatically compiles and partitions a large dataflow design across multiple chips with RDMA-based inter-FPGA communication. Our solution shows a 2.7× speed up on a quad-FPGA platform compared to a single FPGA. Additionally, we introduce a refined cost model for frame-based inter-FPGA communication to better accommodate the variable data rates inherent in proteomic data processing. This reduces the inter-FPGA data movement by up to 73%. Finally, SpectraFlux achieves speedups of up to 11× and 17× over SOTA FPGA and GPU accelerators, respectively.

## 中文摘要

通过质谱（MS）对蛋白质进行鉴定与定量是蛋白质组学的基础，可为生物系统与疾病状态提供洞察。然而，当前的聚类工具难以处理大规模数据集。我们提出 SpectraFlux，一种基于多块 FPGA 的架构，用于加速质谱聚类，其性能优于现有的 CPU、GPU 和 FPGA 设计。它采用异构聚类内核以实现自适应的桶大小管理，并通过区分片上存储与高带宽内存（HBM）存储方案来优化内存使用。SpectraFlux 构建于 TAPA-CS 框架之上，该框架可自动将大规模数据流设计编译并划分到多个芯片上，并基于 RDMA 实现 FPGA 间通信。相比单块 FPGA，我们的方案在四块 FPGA 平台上实现了 2.7× 的加速。此外，我们针对基于帧（frame-based）的 FPGA 间通信提出了一种改进的代价模型，以更好地适应蛋白质组数据处理中固有的可变数据速率，这将 FPGA 间的数据搬运量最多降低了 73%。最终，SpectraFlux 相较于最先进的 FPGA 和 GPU 加速器分别实现了最高 11× 和 17× 的加速。

## 英文关键词

Multi-FPGA design ; Mass Spectrum Clustering ; HD Computing ; Hierarchical Clustering ; High-Bandwidth Memory (HBM)

## 中文关键词

多 FPGA 设计；质谱聚类；超维计算（HD Computing）；层次聚类；高带宽内存（HBM）

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
