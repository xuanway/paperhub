---
title: "Exploring GPU-to-GPU Communication: Insights into Supercomputer Interconnects"
description: "SC 2024 · Leadership-class Supercomputers · 探索 GPU 间通信：超级计算机互连的洞见"
tags:
  - "SC2024"
  - "Accelerators"
  - "HPC Infrastructure"
  - "Performance Evaluation and/or Optimization Tools"
---

# Exploring GPU-to-GPU Communication: Insights into Supercomputer Interconnects

**中文标题：** 探索 GPU 间通信：超级计算机互连的洞见

**所属 Session：** [Leadership-class Supercomputers](index.md) · [SC 2024](../index.md)

**作者：** Daniele De Sensi, Lorenzo Pichetti, Flavio Vella, Tiziano De Matteis, Zebin Ren, Luigi Fusco, Matteo Turisini, Daniele Cesarini, Kurt Lust, Animesh Trivedi, Duncan Roweth, Filippo Spiga, Salvatore Di Girolamo, Torsten Hoefler

**来源：** SC 2024，pp. 513–527；[DOI](https://doi.org/10.1109/SC41406.2024.00039)

## 英文摘要

Multi-GPU nodes are increasingly common in the rapidly evolving landscape of exascale supercomputers. On these systems, GPUs on the same node are connected through dedicated networks, with bandwidths up to a few terabits per second. However, gauging performance expectations and maximizing system efficiency is challenging due to different technologies, design options, and software layers. This paper comprehensively characterizes three supercomputers — Alps, Leonardo, and LUMI — each with a unique architecture and design. We focus on performance evaluation of intra-node and inter-node interconnects on up to 4,096 GPUs, using a mix of intra-node and inter-node benchmarks. By analyzing its limitations and opportunities, we aim to offer practical guidance to researchers, system architects, and software developers dealing with multi-GPU supercomputing. Our results show that there is untapped bandwidth, and there are still many opportunities for optimization, ranging from network to software optimization.

## 中文摘要

在快速演进的百亿亿次超级计算机格局中，多 GPU 节点日益普遍。在这些系统上，同一节点上的 GPU 通过专用网络相连，带宽可达每秒数太比特。然而，由于技术、设计方案和软件层次各不相同，评估性能预期并最大化系统效率颇具挑战性。本文全面表征了三台超级计算机——Alps、Leonardo 和 LUMI——它们各自具有独特的架构与设计。我们聚焦于最多 4096 个 GPU 上节点内与节点间互连的性能评估，并混合使用节点内与节点间基准测试。通过分析其局限与机会，我们旨在为从事多 GPU 超级计算的研究人员、系统架构师和软件开发人员提供实用指导。我们的结果表明，存在尚未被利用的带宽，并且从网络到软件优化仍有大量优化机会。

## 中文关键词

多 GPU 互连；节点内通信；节点间通信；带宽利用率；性能表征

[返回 Leadership-class Supercomputers](index.md) · [SC 2024 主页](../index.md)
