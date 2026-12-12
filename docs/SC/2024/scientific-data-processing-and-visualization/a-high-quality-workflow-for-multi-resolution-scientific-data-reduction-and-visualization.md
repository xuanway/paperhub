---
title: "A High-Quality Workflow for Multi-Resolution Scientific Data Reduction and Visualization"
description: "SC 2024 · Scientific Data Processing and Visualization · 面向多分辨率科学数据约减与可视化的高质量工作流"
tags:
  - "SC2024"
  - "Algorithms"
  - "Data Movement and Memory"
  - "I/O, Storage, Archive"
---

# A High-Quality Workflow for Multi-Resolution Scientific Data Reduction and Visualization

**中文标题：** 面向多分辨率科学数据约减与可视化的高质量工作流

**所属 Session：** [Scientific Data Processing and Visualization](index.md) · [SC 2024](../index.md)

**作者：** Daoce Wang, Pascal Grosset, Jesus Pulido, Tushar M. Athawale, Jiannan Tian, Kai Zhao, Zarija Lukic, Axel Huebl, Zhe Wang, James Ahrens, Dingwen Tao

**来源：** SC 2024，pp. 1350–1367；[DOI](https://doi.org/10.1109/SC41406.2024.00091)

## 英文摘要

Multi-resolution methods such as Adaptive Mesh Refinement (AMR) can enhance storage efficiency for HPC applications generating vast volumes of data. However, their applicability is limited and cannot be universally deployed across all applications. Furthermore, integrating lossy compression with multi-resolution techniques to further boost storage efficiency encounters significant barriers. To this end, we introduce an innovative workflow that facilitates high-quality multi-resolution data compression for both uniform and AMR simulations. Initially, to extend the usability of multi-resolution techniques, our workflow employs a compression-oriented Region of Interest (ROI) extraction method, transforming uniform data into a multi-resolution format. Subsequently, to bridge the gap between multi-resolution techniques and lossy compressors, we optimize three distinct compressors, ensuring their optimal performance on multi-resolution data. These optimizations can improve the compression ratio of SOTA approaches by up to 3.3× under the same data quality loss. Lastly, we incorporate an advanced uncertainty visualization method into our workflow to understand the potential impacts of lossy compression. Experimental evaluation demonstrates that our workflow achieves significant compression quality improvements.

## 中文摘要

自适应网格细化（AMR）等多分辨率方法可以提高生成海量数据的 HPC 应用的存储效率。然而，它们的适用性有限，无法普遍部署到所有应用中。此外，将有损压缩与多分辨率技术结合以进一步提升存储效率会遇到重大障碍。为此，我们引入了一种创新的工作流，可为均匀数据和 AMR 模拟实现高质量的多分辨率数据压缩。首先，为了扩展多分辨率技术的可用性，我们的工作流采用了一种面向压缩的感兴趣区域（ROI）提取方法，将均匀数据转换为多分辨率格式。随后，为弥合多分辨率技术与有损压缩器之间的差距，我们优化了三种不同的压缩器，确保它们在多分辨率数据上达到最佳性能。在相同的数据质量损失下，这些优化可将 SOTA 方法的压缩比提升多达 3.3×。最后，我们在工作流中加入了先进的不确定性可视化方法，以理解有损压缩的潜在影响。实验评估表明，我们的工作流实现了显著的压缩质量提升。

## 中文关键词

多分辨率数据；自适应网格细化；有损压缩；感兴趣区域；不确定性可视化

[返回 Scientific Data Processing and Visualization](index.md) · [SC 2024 主页](../index.md)
