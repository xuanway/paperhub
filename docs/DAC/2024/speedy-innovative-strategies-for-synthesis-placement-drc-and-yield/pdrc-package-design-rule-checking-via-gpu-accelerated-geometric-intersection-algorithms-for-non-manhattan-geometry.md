---
title: "PDRC: Package Design Rule Checking via GPU-Accelerated Geometric Intersection Algorithms for Non-Manhattan Geometry"
description: "DAC 2024 · SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield · PDRC：面向非曼哈顿几何的 GPU 加速几何相交算法封装设计规则检查"
tags:
  - "DAC2024"
  - "design rule checking"
  - "package design"
  - "GPU acceleration"
---

# PDRC: Package Design Rule Checking via GPU-Accelerated Geometric Intersection Algorithms for Non-Manhattan Geometry

**中文标题：** PDRC：面向非曼哈顿几何的 GPU 加速几何相交算法封装设计规则检查

**所属 Session：** [SPeeDY: Innovative Strategies for Synthesis, Placement, DRC, and Yield](index.md) · [DAC 2024](../index.md)

**作者：** Jiaxi Jiang, Lancheng Zou, Wenqian Zhao, Zhuolun He, Tinghuan Chen, Bei Yu

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a119；[DOI](https://doi.org/10.1145/3649329.3657367)

## 英文摘要

With the emergence of chiplet technology, the scale of IC packaging design has been steadily increasing, making the utilization of traditional design rule checking (DRC) methods more time-consuming. In this paper, we propose PDRC, a package-level design rule checker for non-manhattan geometry with GPU acceleration. PDRC employs hierarchical interval lists within an iterative parallel sweepline framework to implement the geometric intersection algorithm, thereby finishing design rule checking tasks. Experimental results have demonstrated 30 - 50 times speedup achieved by PDRC compared with two CPU-based checkers.

## 中文摘要

随着芯粒（chiplet）技术的兴起，IC 封装设计的规模持续增长，使得传统设计规则检查（design rule checking，DRC）方法的使用越来越耗时。本文提出了 PDRC，一款面向非曼哈顿几何、具有 GPU 加速的封装级设计规则检查器。PDRC 在迭代式并行扫描线框架内采用层次化区间列表来实现几何相交算法，从而完成设计规则检查任务。实验结果表明，与两款基于 CPU 的检查器相比，PDRC 实现了 30 至 50 倍的加速。

## 英文关键词

design rule checking ; package design ; GPU acceleration ; geometric intersection ; non-Manhattan geometry

## 中文关键词

设计规则检查；封装设计；GPU 加速；几何相交；非曼哈顿几何

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
