---
title: "Designing a GPU-Accelerated Communication Layer for Efficient Fluid-Structure Interaction Computations on Heterogenous Systems"
description: "SC 2024 · Computational Efficiency and Learning Techniques · 为异构系统上高效流固耦合计算设计 GPU 加速的通信层"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Artificial Intelligence/Machine Learning"
---

# Designing a GPU-Accelerated Communication Layer for Efficient Fluid-Structure Interaction Computations on Heterogenous Systems

**中文标题：** 为异构系统上高效流固耦合计算设计 GPU 加速的通信层

**所属 Session：** [Computational Efficiency and Learning Techniques](index.md) · [SC 2024](../index.md)

**作者：** Aristotle Martin, Geng Liu, Balint Joo, Runxin Wu, Mohammed S. Kabir, Erik W. Draeger, Amanda Randles

**来源：** SC 2024，pp. 1483–1502；[DOI](https://doi.org/10.1109/SC41406.2024.00099)

## 英文摘要

As biological research demands simulations with increasingly larger cell counts, optimizing these models for large-scale deployment on heterogeneous supercomputing resources becomes crucial. This requires the redesign of fluid-structure interaction tasks written around distributed data structures built for CPU-based systems, where design flexibility and overall memory footprint are key considerations, to instead be performant on CPU-GPU machines. This paper describes the trade-offs of offloading communication tasks to the GPUs and the corresponding changes to the underlying data structures required, along with new algorithms that significantly reduce time-to-solution. At scale performance of our GPU implementation is evaluated on the Polaris and Frontier leadership systems. Real-world workloads involving millions of deformable cells are evaluated. We analyze the competing factors that come into play when designing a communication layer for a fluid-structure interaction code, including code efficiency, complexity, and GPU memory demands, and offer advice to other high performance computing applications facing similar decisions.

## 中文摘要

随着生物学研究需要对越来越多的细胞数量进行模拟，针对异构超级计算资源优化这些模型以实现大规模部署变得至关重要。这要求重新设计围绕面向 CPU 系统的分布式数据结构编写的流固耦合任务，使其在 CPU-GPU 机器上具备良好性能，而在原有设计中设计灵活性和整体内存占用是关键考量。本文描述了将通信任务卸载到 GPU 的权衡、由此需要对底层数据结构做出的相应修改，以及可显著缩短求解时间的新算法。我们在 Polaris 和 Frontier 领导级系统上评估了 GPU 实现的大规模性能。评估涉及数百万可变形细胞的真实工作负载。我们分析了为流固耦合代码设计通信层时相互竞争的因素，包括代码效率、复杂度和 GPU 内存需求，并为面临类似决策的其他高性能计算应用提供建议。

## 英文关键词

Computational fluid dynamics, fluid structure interaction, GPU computing, high performance computing

## 中文关键词

计算流体力学；流固耦合；GPU 计算；高性能计算

[返回 Computational Efficiency and Learning Techniques](index.md) · [SC 2024 主页](../index.md)
