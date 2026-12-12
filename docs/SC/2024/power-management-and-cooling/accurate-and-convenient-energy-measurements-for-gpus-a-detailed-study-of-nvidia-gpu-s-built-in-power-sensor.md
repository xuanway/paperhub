---
title: "Accurate and Convenient Energy Measurements for GPUs: A Detailed Study of NVIDIA GPU's Built-in Power Sensor"
description: "SC 2024 · Power Management and Cooling · 面向 GPU 的精确便捷能耗测量：NVIDIA GPU 内置功率传感器的详细研究"
tags:
  - "SC2024"
  - "Accelerators"
  - "Energy Efficiency"
  - "Facilities"
---

# Accurate and Convenient Energy Measurements for GPUs: A Detailed Study of NVIDIA GPU's Built-in Power Sensor

**中文标题：** 面向 GPU 的精确便捷能耗测量：NVIDIA GPU 内置功率传感器的详细研究

**所属 Session：** [Power Management and Cooling](index.md) · [SC 2024](../index.md)

**作者：** Zeyu Yang, Karel Adamek, Wesley Armour

**来源：** SC 2024，pp. 307–323；[DOI](https://doi.org/10.1109/SC41406.2024.00028)

## 英文摘要

GPU has emerged as the go-to accelerator for HPC workloads, however its power consumption has become a major limiting factor for further scaling HPC systems. An accurate understanding of GPU power consumption is essential for further improving its energy efficiency, and consequently reducing the associated carbon footprint. Despite the limited documentation and lack of understanding, NVIDIA GPUs’ built-in power sensor is widely used in energy-efficient computing research. Our study seeks to elucidate the internal mechanisms of the power readings provided by nvidia-smi and assess the accuracy of the measurements. We evaluated over 70 different GPUs across 12 architectural generations, and identified several unforeseen problems that can lead to drastic under/overestimation of energy consumed, for example on the A100 and H100 GPUs only 25% of the runtime is sampled. We proposed several mitigations that could reduce the energy measurement error by an average of 35% in the test cases we present.

## 中文摘要

GPU 已成为 HPC 工作负载的首选加速器，然而其功耗已成为 HPC 系统进一步扩展的主要限制因素。准确理解 GPU 功耗对于进一步提升其能效、进而减少相关碳足迹至关重要。尽管文档有限且缺乏理解，NVIDIA GPU 内置的功率传感器仍被广泛用于高能效计算研究。我们的研究旨在阐明 nvidia-smi 所提供功率读数的内部机制，并评估其测量的准确性。我们在 12 个架构世代的 70 多种不同 GPU 上进行了评估，发现了若干未曾预料的问题，这些问题可能导致能耗被严重低估或高估，例如在 A100 和 H100 GPU 上仅 25% 的运行时间被采样。我们提出了若干缓解措施，在我们给出的测试用例中平均可将能耗测量误差降低 35%。

## 英文关键词

High performance computing, Green computing, Energy consumption, Energy measurement, Power measurement

## 中文关键词

高性能计算；绿色计算；能耗；能耗测量；功率测量

[返回 Power Management and Cooling](index.md) · [SC 2024 主页](../index.md)
