---
title: "EVT: Accelerating Deep Learning Training with Epilogue Visitor Tree"
description: "ASPLOS 2024 · Session 11C · EVT：利用尾声访客树加速深度学习训练"
tags:
  - "ASPLOS2024"
  - "kernel fusion"
  - "epilogue visitor tree"
  - "integer linear programming partitioner"
---

# EVT: Accelerating Deep Learning Training with Epilogue Visitor Tree

**中文标题：** EVT：利用尾声访客树加速深度学习训练

**所属 Session：** [Session 11C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Zhaodong Chen, Andrew Kerr, Richard Cai, Jack Kosaian, Haicheng Wu, Yufei Ding, Yuan Xie

**来源：** ASPLOS 2024 第 3 卷，pp. 301–316；[DOI](https://doi.org/10.1145/3620666.3651369)

## 英文摘要

As deep learning models become increasingly complex, the deep learning compilers are critical for enhancing the system efficiency and unlocking hidden optimization opportunities. Although excellent speedups have been achieved in inference workloads, existing compilers face significant limitations in training. Firstly, the training computation graph involves intricate operations challenging to fuse, such as normalization, loss functions, and reductions, which limit optimization opportunities like kernel fusion. Secondly, the training graph’s additional edges connecting forward and backward operators pose challenges in finding optimal and feasible partitions for kernel fusion. More importantly, existing compilers cannot either generate kernels with state-of-the-art performance on modern GPUs or accommodate diverse fusion patterns. In this paper, we introduce Epilogue Visitor Tree (EVT), a novel compiler that overcomes these limitations. EVT employs novel graph-level compilation passes to unlock hidden fusion and optimization opportunities. It also incorporates a Work partially done during the internship at NVIDIA The source code to reproduce the results is publically available at https: //github.com/apuaaChen/EVT_AE. The CUDA templates of EVT are actively maintained under the official CUTLASS repository https://github. com/NVIDIA/cutlass. novel integer linear programming-based partitioner that efficiently solves the optimal and feasible partitions in complex joint forward-backward graphs. Moreover, we present the Epilogue Visitor Abstraction and introduce the EVT operator compiler that automatically generates flexible epilogues that can be integrated with high-performance main loop implementations from CUTLASS and other SOTA libraries. EVT is evaluated on diverse training workloads across domains and achieves 1.26∼3.1× speedup.

## 中文摘要

随着深度学习模型变得日益复杂，深度学习编译器对于提升系统效率、发掘隐藏的优化机会至关重要。尽管在推理工作负载上已取得出色的加速，现有编译器在训练方面仍面临显著局限。首先，训练计算图涉及难以融合的复杂操作，例如归一化、损失函数与归约，这限制了核融合等优化机会。其次，训练计算图中连接前向与反向算子的额外边，使得为核融合寻找最优且可行的划分变得困难。更重要的是，现有编译器既无法在现代 GPU 上生成达到最先进水平的核，也无法适应多样化的融合模式。本文提出尾声访客树（Epilogue Visitor Tree，EVT），一种克服上述局限的新型编译器。EVT 采用新颖的图级编译遍（graph-level compilation passes）来发掘隐藏的融合与优化机会。它还引入一种新颖的基于整数线性规划的分区器，能在复杂的联合前向-反向图中高效求解最优且可行的划分（原文此处夹杂脚注：部分工作在于 NVIDIA 实习期间完成；复现结果的源代码公开在 https://github.com/apuaaChen/EVT_AE，EVT 的 CUDA 模板在官方 CUTLASS 仓库 https://github.com/NVIDIA/cutlass 下持续维护）。此外，我们提出尾声访客抽象（Epilogue Visitor Abstraction），并引入 EVT 算子编译器，它可以自动生成灵活的尾声（epilogue），并与来自 CUTLASS 及其他 SOTA 库的高性能主循环实现相集成。EVT 在跨领域的多种训练工作负载上进行了评估，实现了 1.26∼3.1× 的加速。

## 英文关键词

kernel fusion ; epilogue visitor tree ; integer linear programming partitioner ; deep learning compiler ; training computation graph

## 中文关键词

核融合；尾声访客树；整数线性规划分区器；深度学习编译器；训练计算图

[返回 Session 11C](index.md) · [ASPLOS 2024 主页](../index.md)