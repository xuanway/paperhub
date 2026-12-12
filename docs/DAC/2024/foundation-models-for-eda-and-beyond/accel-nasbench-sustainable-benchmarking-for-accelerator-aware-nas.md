---
title: "Accel-NASBench: Sustainable Benchmarking for Accelerator-Aware NAS"
description: "DAC 2024 · Foundation Models for EDA and Beyond · Accel-NASBench：面向加速器感知 NAS 的可持续基准"
tags:
  - "DAC2024"
  - "neural architecture search"
  - "NAS benchmark"
  - "training proxy"
---

# Accel-NASBench: Sustainable Benchmarking for Accelerator-Aware NAS

**中文标题：** Accel-NASBench：面向加速器感知 NAS 的可持续基准

**所属 Session：** [Foundation Models for EDA and Beyond](index.md) · [DAC 2024](../index.md)

**作者：** Afzal Ahmad, Linfeng Du, Zhiyao Xie, Wei Zhang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a183；[DOI](https://doi.org/10.1145/3649329.3657391)

## 英文摘要

One of the primary challenges impeding the progress of Neural Architecture Search (NAS) is its extensive reliance on exorbitant computational resources. NAS benchmarks aim to simulate runs of NAS experiments at zero cost, remediating the need for extensive compute. However, existing NAS benchmarks use synthetic datasets and model proxies that make simplified assumptions about the characteristics of these datasets and models, leading to unrealistic evaluations. We present a technique that allows searching for training proxies that reduce the cost of benchmark construction by significant margins, making it possible to construct realistic NAS benchmarks for large-scale datasets. Using this technique, we construct an open-source bi-objective NAS benchmark for the ImageNet2012 dataset combined with the on-device performance of accelerators, including GPUs, TPUs, and FPGAs. Through extensive experimentation with various NAS optimizers and hardware platforms, we show that the benchmark is accurate and allows searching for state-of-the-art hardware-aware models at zero cost.

## 中文摘要

阻碍神经架构搜索（NAS）进展的主要挑战之一是其对昂贵计算资源的广泛依赖。NAS 基准旨在以零成本模拟 NAS 实验的运行，从而缓解对大规模计算的需求。然而，现有 NAS 基准使用合成数据集和模型代理，对这些数据集和模型的特性做出了简化假设，导致评估不切实际。我们提出一种技术，能够搜索训练代理，从而以显著幅度降低基准构建的成本，使得为大规模数据集构建贴近实际的 NAS 基准成为可能。利用该技术，我们构建了一个开源的双目标 NAS 基准，针对 ImageNet2012 数据集，并结合加速器（包括 GPU、TPU 和 FPGA）的端侧性能。通过对各种 NAS 优化器和硬件平台的大量实验，我们表明该基准是准确的，并允许以零成本搜索最先进的硬件感知模型。

## 英文关键词

neural architecture search ; NAS benchmark ; training proxy ; hardware-aware models ; ImageNet2012

## 中文关键词

神经架构搜索；NAS 基准；训练代理；硬件感知模型；ImageNet2012

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
