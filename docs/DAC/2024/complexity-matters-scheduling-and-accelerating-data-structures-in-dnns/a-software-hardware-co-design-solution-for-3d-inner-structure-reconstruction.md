---
title: "A Software-Hardware Co-design Solution for 3D Inner Structure Reconstruction"
description: "DAC 2024 · Complexity Matters: Scheduling and Accelerating Data Structures in DNNs · 面向 3D 内部结构重建的软硬件协同设计方案"
tags:
  - "DAC2024"
  - "3D reconstruction"
  - "software-hardware co-design"
  - "near-memory acceleration"
---

# A Software-Hardware Co-design Solution for 3D Inner Structure Reconstruction

**中文标题：** 面向 3D 内部结构重建的软硬件协同设计方案

**所属 Session：** [Complexity Matters: Scheduling and Accelerating Data Structures in DNNs](index.md) · [DAC 2024](../index.md)

**作者：** Xingchen Li, Zhe Zhou, Qilin Zheng, Guangyu Sun, Qian, Kun Wang, Chenhao Xue

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a281；[DOI](https://doi.org/10.1145/3649329.3656522)

## 英文摘要

Volume imaging (3D model with inner structure) is widely applied to various areas, such as medical diagnosis and archaeology. Especially during the COVID-19 pandemic, there is a great demand for lung CT. However, it is quite time-consuming to generate a 3D model by reconstructing the internal structure of an object. To make things worse, due to the poor data locality of the reconstruction algorithm, researchers are pessimistic about accelerating it with ASIC. Besides the locality issue, we find that the complex synchronization is also a major obstacle for 3D reconstruction. To overcome the problems, we propose a holistic solution using software-hardware co-design. We first provide a unified programming model to cover various 3D reconstruction tasks. Then, we redesign the dataflow of the reconstruction algorithm to improve data locality. In addition, we remove unnecessary synchronizations by carefully analyzing the data dependency. After that, we propose a novel near-memory acceleration architecture, called Waffle, for further improvement. Experiment results show that Waffle in a package can achieve 3.51×∼ 3.96× speedup over a cluster of 10 GPUs with 9.35×∼ 10.97× energy efficiency.

## 中文摘要

体成像（带内部结构的 3D 模型）被广泛应用于医学诊断与考古等多个领域。尤其是在 COVID-19 疫情期间，肺部 CT 的需求巨大。然而，通过重建物体的内部结构来生成 3D 模型相当耗时。更糟的是，由于重建算法的数据局部性较差，研究者对用 ASIC 对其进行加速持悲观态度。除局部性问题外，我们发现复杂的同步也是 3D 重建的主要障碍。为克服这些问题，我们提出一种采用软硬件协同设计的整体方案。我们首先提供一个统一的编程模型，以覆盖各类 3D 重建任务。然后，我们重新设计重建算法的数据流以改善数据局部性。此外，我们通过仔细分析数据依赖关系去除了不必要的同步。此后，我们提出一种名为 Waffle 的新颖近存计算加速架构以进一步提升性能。实验结果表明，单个封装中的 Waffle 相比由 10 块 GPU 构成的集群可取得 3.51×∼3.96× 的加速和 9.35×∼10.97× 的能效提升。

## 英文关键词

3D reconstruction ; software-hardware co-design ; near-memory acceleration ; data locality ; synchronization removal

## 中文关键词

3D 重建；软硬件协同设计；近存计算加速；数据局部性；同步消除

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
