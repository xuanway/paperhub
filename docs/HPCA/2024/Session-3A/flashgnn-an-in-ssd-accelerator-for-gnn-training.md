---
title: "FlashGNN: An In-SSD Accelerator for GNN Training"
description: "HPCA 2024 · Computational SSD"
tags:
  - "HPCA2024"
  - "Computational SSD"
---

# FlashGNN: An In-SSD Accelerator for GNN Training

**作者：** Fuping Niu, Xiaofei Liao, Hai Jin（Huazhong University of Science and Technology）；Jianhui Yue, Jiangqiu Shen（Michigan Technological University）

**会议：** HPCA 2024，pp. 361–378；[DOI](https://doi.org/10.1109/HPCA57654.2024.00035)

---

## 中文标题

FlashGNN：面向 GNN 训练的 SSD 内加速器

## 英文摘要

Recently, Graph Neural Networks (GNNs) have emerged as powerful tools for data analysis, surpassing traditional algorithms in various applications. However, the growing size of real-world datasets has outpaced the capabilities of centralized CPU or GPU-based systems. To address this challenge, numerous distributed systems have been proposed. However, these systems suffer from low hardware utilization due to slow network data exchange. While SSDs provide a promising alternative with large capacity and improved access latency, SSD-based GNN training on a single computer is bottlenecked by slow PCIe bus data transfer. This bottleneck leads to low CPU and GPU utilization, as confirmed by our experiments. Moreover, the design of in-SSD GNN training is hindered by slow access to flash memory. FlashGNN is a proposed solution that overcomes the PCIe bottleneck, fully utilizes I/O parallelism in flash chips, and maximizes data reuse from fetched flash memory chunks for efficient GNN training. We achieve this by designing the SSD firmware to coordinate data movements and hardware unit access. To address design challenges arising from slow flash memory and limited resources, we propose a novel node-wise GNN training method, an efficient scheduling algorithm for flash requests, and a high-performance subgraph generation method. Experimental results demonstrate that FlashGNN outperforms Ginex, a state-of-the-art SSD-based GNN training system, with a speed-up ratio ranging from 4.89× to 11.83× and achieves energy savings of 57.14× to 192.66× for four typical real-world graph datasets. Additionally, FlashGNN is up to 23.17× more efficient than the enhanced state-of-the-art in-storage accelerator, SmartSAGE+.

## 中文摘要

近年来，图神经网络（GNN）已成为强大的数据分析工具，在多种应用中超越传统算法。然而真实数据集规模的增长已超出集中式 CPU 或 GPU 系统的能力。为应对该挑战，已有许多分布式系统被提出，但这些系统因网络数据交换缓慢而硬件利用率偏低。SSD 凭借大容量与更佳的访问时延提供了有前景的替代方案，但在单机上基于 SSD 的 GNN 训练受制于 PCIe 总线数据传输缓慢——我们的实验证实，这一瓶颈导致 CPU 与 GPU 利用率低下。此外，SSD 内 GNN 训练的设计还受制于闪存访问缓慢。FlashGNN 是一种克服 PCIe 瓶颈、充分利用闪存芯片 I/O 并行性、并最大化所取闪存数据块复用的方案，以实现高效 GNN 训练。我们通过设计 SSD 固件来协调数据移动与硬件单元访问达成这一目标。为应对闪存访问慢与资源受限带来的设计挑战，我们提出一种新颖的节点级 GNN 训练方法、一种高效的闪存请求调度算法，以及一种高性能子图生成方法。实验结果表明，在四个典型真实图数据集上，FlashGNN 相比最先进的基于 SSD 的 GNN 训练系统 Ginex 取得 4.89× 至 11.83× 的加速与 57.14× 至 192.66× 的节能。此外，FlashGNN 相比增强版最先进存储内加速器 SmartSAGE+ 效率最高提升 23.17×。

## 英文关键词

In-SSD accelerator; Near-data accelerator; GNN training

## 中文关键词

SSD 内加速器；近数据加速器；GNN 训练

[返回 Session 3A](index.md) · [HPCA 2024 主页](../index.md)
