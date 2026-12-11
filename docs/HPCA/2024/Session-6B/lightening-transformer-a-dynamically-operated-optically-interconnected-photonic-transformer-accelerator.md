---
title: "Lightening-Transformer: A Dynamically-Operated Optically-Interconnected Photonic Transformer Accelerator"
description: "HPCA 2024 · Emerging Technology"
tags:
  - "HPCA2024"
  - "Emerging Technology"
---

# Lightening-Transformer: A Dynamically-Operated Optically-Interconnected Photonic Transformer Accelerator

**作者：** Hanqing Zhu, Jiaqi Gu, Hanrui Wang, Zixuan Jiang, Zhekai Zhang, Rongxing Tang, Chenghao Feng, Song Han, Ray T. Chen, David Z. Pan（The University of Texas at Austin / Massachusetts Institute of Technology）

**会议：** HPCA 2024，pp. 686–703；[DOI](https://doi.org/10.1109/HPCA57654.2024.00059)

---

## 中文标题

Lightening-Transformer：动态运行、光互连的光子 Transformer 加速器

## 英文摘要

The wide adoption and significant computing resource cost of attention-based transformers, e.g., Vision Transformers and large language models, have driven the demand for efficient hardware accelerators. While electronic accelerators have been commonly used, there is a growing interest in exploring photonics as an alternative technology due to its high energy efficiency and ultra-fast processing speed. Photonic accelerators have demonstrated promising results for convolutional neural networks (CNNs) workloads, which predominantly rely on weight-static linear operations. However, they encounter challenges when it comes to efficiently supporting attention-based Transformer architectures, raising questions about the applicability of photonics to advanced machine-learning tasks. The primary hurdle lies in their inefficiency in handling the unique workloads inherent to Transformers, i.e., dynamic and full-range tensor multiplication. In this work, we propose Lightening-Transformer, the first light-empowered, high-performance, and energy-efficient photonic Transformer accelerator. To overcome the fundamental limitation of existing photonic tensor core designs, we introduce a novel dynamically-operated photonic tensor core, DPTC, consisting of a crossbar array of interference-based optical vector dot-product engines, supporting highly parallel, dynamic, and full-range matrix multiplication. Furthermore, we design a dedicated accelerator that integrates our novel photonic computing cores with photonic interconnects for inter-core data broadcast, fully unleashing the power of optics. The comprehensive evaluation demonstrates that Lightening-Transformer achieves >2.6× energy and >12× latency reductions compared to prior photonic accelerators and delivers the lowest energy cost and 2 to 3 orders of magnitude lower energy-delay product compared to the electronic Transformer accelerator, all while maintaining digital-comparable accuracy. Our work highlights the immense potential of photonics for efficient hardware accelerators, particularly for advanced machine-learning workloads, such as Transformer-backboned large language models (LLM). Our implementation is available at https://github.com/zhuhanqing/Lightening-Transformer.

## 中文摘要

基于注意力的 Transformer（例如视觉 Transformer 与大语言模型）被广泛采用且计算资源开销巨大，这推动了对高效硬件加速器的需求。尽管电子加速器已被普遍使用，光子学因其高能效与超快处理速度作为替代技术正日益受到关注。光子加速器在主要依赖权重静态线性运算的卷积神经网络（CNN）工作负载上已展现良好结果；但在高效支撑基于注意力的 Transformer 架构时却面临挑战，这使人们质疑光子学对先进机器学习任务的适用性。主要障碍在于其处理 Transformer 特有的动态、全范围张量乘法时效率低下。本工作提出 Lightening-Transformer——首个以光赋能的高性能、高能效光子 Transformer 加速器。为克服现有光子张量核设计的根本局限，我们提出一种新颖的动态运行光子张量核 DPTC，它由基于干涉的光学向量点积引擎的交叉阵列构成，支持高度并行、动态且全范围的矩阵乘法。此外，我们设计了一款专用加速器，将新颖的光子计算核与用于核间数据广播的光互连集成，充分释放光学的力量。全面评估表明，相比此前光子加速器，Lightening-Transformer 实现 >2.6× 的能耗降低与 >12× 的时延降低；相比电子 Transformer 加速器，它以最低的能量成本取得低 2 至 3 个数量级的能耗—时延积，同时保持与数字实现相当的精度。本工作凸显了光子学在高效硬件加速器方面的巨大潜力，尤其是面向 Transformer 骨干的大语言模型（LLM）等先进机器学习负载。实现代码见 https://github.com/zhuhanqing/Lightening-Transformer。

## 英文关键词

photonic computing; Transformer; photonic tensor core; optical interconnect; energy efficiency

## 中文关键词

光子计算；Transformer；光子张量核；光互连；能效

[返回 Session 6B](index.md) · [HPCA 2024 主页](../index.md)
