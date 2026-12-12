---
title: "Dyn-Bitpool: A Two-sided Sparse CIM Accelerator Featuring a Balanced Workload Scheme and High CIM Macro Utilization"
description: "DAC 2024 · STCO for Embedded Compute in Memory Devices and Circuits · Dyn-Bitpool：一种具备均衡负载方案与高 CIM 宏利用率的双侧稀疏 CIM 加速器"
tags:
  - "DAC2024"
  - "Computing-in-memory"
  - "Two-sided Sparsity"
  - "Workload Balance"
---

# Dyn-Bitpool: A Two-sided Sparse CIM Accelerator Featuring a Balanced Workload Scheme and High CIM Macro Utilization

**中文标题：** Dyn-Bitpool：一种具备均衡负载方案与高 CIM 宏利用率的双侧稀疏 CIM 加速器

**所属 Session：** [STCO for Embedded Compute in Memory Devices and Circuits](index.md) · [DAC 2024](../index.md)

**作者：** Xujiang Xiang, Zhiheng Yue, Yuxuan Li, Liuxin Lv, Shaojun Wei, Yang Hu, Shouyi Yin

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a35；[DOI](https://doi.org/10.1145/3649329.3655690)

## 英文摘要

Computing-in-memory (CIM), a promising computing paradigm, has demonstrated great energy-efficiency by integrating computing units into memory. However, previous research on CIM has rarely utilized sparsity in activation and weight concurrently. Moreover, new challenges arise when harnessing sparsity in both activation and weight (two-sided sparsity), such as imbalanced workload and low hardware substrate utilization. To fully unleash the acceleration potential brought by two-sided sparsity, we implemented an accelerator called Dyn-Bitpool which innovates on two fronts: 1) a balanced working scheme called "pool first and cross lane sharing" to maximize the available performance benefiting from bit-level sparsity in activation; 2) dynamic topology of CIM arrays to effectively handle low CIM macro utilization issue stemming from value-level sparsity in weight. All the contributions collaborate to speed up Dyn-Bitpool by 1.89x and 2.64x on average on Googlenet, Mobilenetv3, Resnet50, ResNeXt101 and VGG19, compared with two state-of-the-art accelerators featuring CIM.

## 中文摘要

存内计算（CIM）作为一种有前景的计算范式，通过将计算单元集成到存储器中而展现出优异的能效。然而，以往关于 CIM 的研究很少同时利用激活与权重中的稀疏性。此外，在同时利用激活与权重中的稀疏性（双侧稀疏性）时会带来新的挑战，例如工作负载不均衡与硬件基底利用率低。为充分释放双侧稀疏性所带来的加速潜力，我们实现了一个名为 Dyn-Bitpool 的加速器，它在两个方面进行创新：1）一种称为「先池化、跨通道共享」的均衡工作方案，以最大化受益于激活中位级稀疏性的可用性能；2）CIM 阵列的动态拓扑，以有效应对源自权重中值级稀疏性的 CIM 宏利用率偏低问题。所有贡献协同作用，使 Dyn-Bitpool 在 Googlenet、Mobilenetv3、Resnet50、ResNeXt101 与 VGG19 上相较两个具备 CIM 的最先进加速器，平均分别加速 1.89 倍与 2.64 倍。

## 英文关键词

Computing-in-memory ; Two-sided Sparsity ; Workload Balance ; CIM Macro Utilization ; Dynamic Topology

## 中文关键词

存内计算；双侧稀疏性；工作负载均衡；CIM 宏利用率；动态拓扑

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
