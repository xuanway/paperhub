---
title: "Enabling Multi-Tensor Fused Dataflow for Transformer Models on Spatial Accelerators"
description: "DAC 2024 · Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI · 实现空间加速器上 Transformer 模型的多张量算子融合"
tags:
  - "DAC2024"
  - "dataflow"
  - "inter-operator"
  - "fusion"
---

# Enabling Multi-Tensor Fused Dataflow for Transformer Models on Spatial Accelerators

**中文标题：** 实现空间加速器上 Transformer 模型的多张量算子融合

**所属 Session：** [Optimizing Both Directions: Better AI Algorithm for Systems and Better Systems for AI](index.md) · [DAC 2024](../index.md)

**作者：** Lei Xu, Zhiwen Mo, Qin Wang, Jianfei Jiang, Naifeng Jing, Shanghai Jiao Tong

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a232；[DOI](https://doi.org/10.1145/3649329.3657317)

## 英文摘要

In transformer models, data reuse within an operator is insufficient, which prompts more aggressive multiple tensor-wise operator fusion (multi-tensor fusion). Due to the complexity in tensor-wise operator dataflow, conventional fusion techniques often fall short by limited dataflow options and short fusion length. In this study, we first identify three challenges on multi-tensor fusion that result in inferior fusions. Then we propose dataflow adaptive tiling (DAT), a novel inter-operator dataflow to enable an efficient fusion of multiple operators connected in any form and chained in any length. Then, we broaden the dataflow exploration from intraoperator to inter-operator and develop an exploration framework to quickly find the best dataflow on spatial accelerators with given on-chip buffer size. Experiment results show that DAT delivers 2.24× and 1.74× speedup and 35.5% and 15.5% energy savings on average for edge and cloud accelerators, respectively, comparing to the state-of-the-art dataflow explorer FLAT. DAT is open-sourced at https://github.com/lxu28973/DAT.git.

## 中文摘要

在 Transformer 模型中，单个算子内部的数据复用并不充分，这促使更加激进的多张量算子融合（multi-tensor fusion）。由于张量级算子数据流的复杂性，传统融合技术往往因数据流选项有限、融合长度过短而表现不佳。在本研究中，我们首先指出多张量融合中导致融合效果不佳的三个挑战。随后，我们提出数据流自适应分块（dataflow adaptive tiling，DAT），这是一种新颖的算子间数据流，可高效融合以任意形式连接、以任意长度成链的多个算子。进而，我们将数据流探索从算子内扩展到算子间，并开发了一个探索框架，用于在给定片上缓冲区大小的空间加速器上快速找到最佳数据流。实验结果表明，与最先进的数据流探索器 FLAT 相比，DAT 在边缘与云端加速器上平均分别带来 2.24× 与 1.74× 的加速，以及 35.5% 与 15.5% 的能耗节省。DAT 已在 https://github.com/lxu28973/DAT.git 开源。

## 英文关键词

dataflow ; inter-operator ; fusion ; accelerator ; transformer

## 中文关键词

数据流；算子间；融合；加速器；Transformer

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
