---
title: "cuSZp2: A GPU Lossy Compressor with Extreme Throughput and Optimized Compression Ratio"
description: "SC 2024 · High-Performance Compression and I/O Management · cuSZp2：兼具极致吞吐量与优化压缩比的 GPU 有损压缩器"
tags:
  - "SC2024"
  - "Accelerators"
  - "Algorithms"
  - "Data Compression"
---

# cuSZp2: A GPU Lossy Compressor with Extreme Throughput and Optimized Compression Ratio

**中文标题：** cuSZp2：兼具极致吞吐量与优化压缩比的 GPU 有损压缩器

**所属 Session：** [High-Performance Compression and I/O Management](index.md) · [SC 2024](../index.md)

**作者：** Yafan Huang, Sheng Di, Guanpeng Li, Franck Cappello

**来源：** SC 2024，pp. 188–205；[DOI](https://doi.org/10.1109/SC41406.2024.00021)

## 英文摘要

Existing GPU lossy compressors suffer from expensive data movement overheads, inefficient memory access patterns, and high synchronization latency, resulting in limited throughput. This work proposes CUSZP2, a generic single-kernel error-bounded lossy compressor purely on GPUs designed for applications that require high speed, such as large-scale GPU simulation and large language model training. In particular, CUSZP2 proposes a novel lossless encoding method, optimizes memory access patterns, and hides synchronization latency, achieving extreme end-to-end throughput and optimized compression ratio. Experiments on NVIDIA A100 GPU with 9 real-world HPC datasets demonstrate that, even with higher compression ratios and data quality, CUSZP2 can deliver on average 332.42 and 513.04 GB/s end-to-end throughput for compression and decompression, respectively, which is around 2× of existing pure-GPU compressors and 200× of CPU-GPU hybrid compressors.

## 中文摘要

现有的 GPU 有损压缩器受制于高昂的数据移动开销、低效的内存访问模式以及较高的同步延迟，导致吞吐量受限。本工作提出 CUSZP2，这是一种完全在 GPU 上实现的通用单内核误差有界有损压缩器，专为需要高速处理的应用而设计，例如大规模 GPU 仿真与大语言模型训练。具体而言，CUSZP2 提出了一种新颖的无损编码方法，优化了内存访问模式，并隐藏了同步延迟，从而实现了极致的端到端吞吐量与优化的压缩比。在 NVIDIA A100 GPU 上使用 9 个真实 HPC 数据集进行的实验表明，即使在更高的压缩比与数据质量下，CUSZP2 在压缩和解压上仍可分别达到平均 332.42 GB/s 和 513.04 GB/s 的端到端吞吐量，约为现有纯 GPU 压缩器的 2×，以及 CPU-GPU 混合压缩器的 200×。

## 英文关键词

Data Compression, Parallel Computing, GPU

## 中文关键词

数据压缩；并行计算；GPU

[返回 High-Performance Compression and I/O Management](index.md) · [SC 2024 主页](../index.md)
