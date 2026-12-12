---
title: "High-ratio Scientific Lossy Compression on GPUs with Optimized Multi-level Interpolation"
description: "SC 2024 · High-Performance Compression and I/O Management · 面向 GPU 的优化多级插值高压缩比科学有损压缩"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# High-ratio Scientific Lossy Compression on GPUs with Optimized Multi-level Interpolation

**中文标题：** 面向 GPU 的优化多级插值高压缩比科学有损压缩

**所属 Session：** [High-Performance Compression and I/O Management](index.md) · [SC 2024](../index.md)

**作者：** Jinyang Liu, Jiannan Tian, Shixun Wu, Sheng Di, Boyuan Zhang, Robert Underwood, Yafan Huang, Jiajun Huang, Kai Zhao, Guanpeng Li, Dingwen Tao, Zizhong Chen, Franck Cappello

**来源：** SC 2024，pp. 158–172；[DOI](https://doi.org/10.1109/SC41406.2024.00019)

## 英文摘要

Error-bounded lossy compression is a critical technique for significantly reducing scientific data volumes. Compared to CPU-based compressors, GPU-based compressors exhibit substantially higher throughputs, fitting better for today’s HPC applications. However, the critical limitations of existing GPU-based compressors are their low compression ratios and qualities, severely restricting their applicability. To overcome these, we introduce a new GPU-based error-bounded scientific lossy compressor named CUSZ-i, with the following contributions: (1) A novel GPU-optimized interpolation-based prediction method significantly improves the compression ratio and decompression data quality. (2) The Huffman encoding module in CUSZ-i is optimized for better efficiency. (3) CUSZ-i is the first to integrate the NVIDIA Bitcomp-lossless as an additional compression-ratio-enhancing module. Evaluations show that CUSZ-i significantly outperforms other latest GPU-based lossy compressors in compression ratio under the same error bound (hence, the desired quality), showcasing a 476% advantage over the second-best. This leads to CUSZ-i’s optimized performance in several real-world use cases.

## 中文摘要

误差有界有损压缩是显著减少科学数据体量的关键技术。与基于 CPU 的压缩器相比，基于 GPU 的压缩器具有显著更高的吞吐量，更契合当今的 HPC 应用。然而，现有基于 GPU 的压缩器的关键局限在于其压缩比与压缩质量偏低，严重限制了它们的适用性。为克服这些局限，我们提出一种全新的基于 GPU 的误差有界科学有损压缩器 CUSZ-i，其贡献如下：（1）一种新颖的、面向 GPU 优化的基于插值的预测方法，显著提升了压缩比与解压数据质量。（2）CUSZ-i 中的 Huffman 编码模块经过优化以获得更高的效率。（3）CUSZ-i 首次将 NVIDIA Bitcomp 无损压缩集成为一个额外的压缩比增强模块。评估表明，在相同的误差界下（即相同的目标质量），CUSZ-i 在压缩比上显著优于其他最新的基于 GPU 的有损压缩器，相较第二名具有 476% 的优势。这使得 CUSZ-i 在若干真实应用场景中取得了优化的性能。

## 中文关键词

误差有界有损压缩；GPU 压缩器；插值预测；Huffman 编码；压缩比

[返回 High-Performance Compression and I/O Management](index.md) · [SC 2024 主页](../index.md)
