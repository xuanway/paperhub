---
title: "G-PASTA: GPU-Accelerated Partitioning Algorithm for Static Timing Analysis"
description: "DAC 2024 · Racing Against Time: Innovations in Timing · G-PASTA：面向静态时序分析的 GPU 加速划分算法"
tags:
  - "DAC2024"
  - "static timing analysis"
  - "task dependency graph"
  - "graph partitioning"
---

# G-PASTA: GPU-Accelerated Partitioning Algorithm for Static Timing Analysis

**中文标题：** G-PASTA：面向静态时序分析的 GPU 加速划分算法

**所属 Session：** [Racing Against Time: Innovations in Timing](index.md) · [DAC 2024](../index.md)

**作者：** Boyang Zhang, Dian-Lun Lin, Che Chang, Cheng-Hsiang Chiu, Bojue Wang, Wan Luan Lee, Chih-Chun Chang, Donghao Fang, Tsung-Wei Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a76；[DOI](https://doi.org/10.1145/3649329.3656230)

## 英文摘要

Recent static timing analysis (STA) engines have leveraged task dependency graph (TDG) parallelism to accelerate various STA algorithms, including graph-based analysis and path-based analysis. Despite the promising speedup via task parallelism, the scheduling cost of a TDG has become dominant when handling large TDGs. To overcome this challenge, we propose G-PASTA, a simple and fast TDG partitioning algorithm to reduce the scheduling cost of large task-parallel STA algorithms. By harnessing the power of GPU computing, G-PASTA incurs minimal cost of partitioning while bringing significant runtime improvement to task-parallel STA algorithms. Compared to a state-ofthe-art CPU-based TDG partitioner, G-PASTA is up to 41.8× faster in partitioning runtime and can improve the overall STA performance by 43% on large designs.

## 中文摘要

近期的静态时序分析（STA）引擎利用任务依赖图（task dependency graph，TDG）并行性来加速各类 STA 算法，包括基于图的分析与基于路径的分析。尽管任务并行带来了可观的加速，但在处理大规模 TDG 时，TDG 的调度开销已成为主导因素。为克服这一挑战，我们提出 G-PASTA，一种简单而快速的 TDG 划分算法，用于降低大规模任务并行 STA 算法的调度开销。借助 GPU 计算的能力，G-PASTA 在划分上的开销极小，同时为任务并行 STA 算法带来显著的运行时间改善。与最先进的基于 CPU 的 TDG 划分器相比，G-PASTA 的划分运行时间最高快 41.8×，并可在大型设计上将整体 STA 性能提升 43%。

## 英文关键词

static timing analysis ; task dependency graph ; graph partitioning ; GPU acceleration ; scheduling cost

## 中文关键词

静态时序分析；任务依赖图；图划分；GPU 加速；调度开销

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
