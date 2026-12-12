---
title: "Data-driven HLS optimization for reconfigurable accelerators"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · 面向可重构加速器的数据驱动 HLS 优化"
tags:
  - "DAC2024"
  - "High-Level Synthesis (HLS)"
  - "Design Space Exploration (DSE)"
  - "FPGA Accelerators"
---

# Data-driven HLS optimization for reconfigurable accelerators

**中文标题：** 面向可重构加速器的数据驱动 HLS 优化

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Aggelos Ferikoglou, Andreas Kakolyris, Vasilis Kypriotis, Dimosthenis Masouros, Dimitrios Soudris, Sotirios Xydis

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a309；[DOI](https://doi.org/10.1145/3649329.3658471)

## 英文摘要

High-Level Synthesis (HLS) has played a pivotal role in making FPGAs accessible to a broader audience by facilitating high-level device programming and rapid microarchitecture customization through the use of directives. However, manually selecting the right directives can be a formidable challenge for programmers lacking a hardware background. This paper introduces an ultra-fast, knowledge-based HLS design optimization method that automatically extracts and applies the most promising directive configurations to the original source code. This optimization approach is entirely data-driven, offering a generalized HLS tuning solution without reliance on Quality of Result (QoR) models or meta-heuristics. We design, implement, and evaluate our methodology using over 100 applications sourced from well-established benchmark suites and GitHub repositories, all running on a Xilinx ZCU104 FPGA. The results are promising, including an average geometric mean speedup of ×7.2 and ×1.35 compared to designer-optimized designs and resource over-provisioning strategies, respectively. Additionally, it demonstrates a high design feasibility score and maintains an average inference latency of 38ms. Comparative analysis with traditional genetic algorithm-based Design Space Exploration (DSE) methods and State-of-the-Art (SoA) approaches reveals that it produces designs of similar quality but at speeds 2-3 orders of magnitude faster. This suggests that it is a highly promising solution for ultra-fast and automated HLS optimization.

## 中文摘要

高层次综合（HLS）在让 FPGA 走向更广泛用户群体方面发挥了关键作用，它通过高层设备编程以及借助编译指示（directive）快速定制微架构，降低了使用门槛。然而，对于缺乏硬件背景的程序员而言，手工选择正确的编译指示是一项艰巨的挑战。本文提出了一种超快、基于知识的 HLS 设计优化方法，能够自动提取最有前景的编译指示配置并将其应用到原始源代码中。该优化方法完全数据驱动，提供了一种通用的 HLS 调优方案，无需依赖结果质量（QoR）模型或元启发式算法。我们使用来自成熟基准测试套件和 GitHub 仓库的 100 多个应用，在 Xilinx ZCU104 FPGA 上设计、实现并评估了我们的方法。结果令人鼓舞：相较于设计者手工优化的设计和资源超额配置策略，几何平均加速比分别达到 ×7.2 和 ×1.35。此外，它展现出较高的设计可行性得分，并保持平均 38ms 的推理延迟。与传统基于遗传算法的设计空间探索（DSE）方法以及最先进（SoA）方法的对比分析表明，它能产出质量相近的设计，但速度快 2-3 个数量级。这表明它对于超快且自动化的 HLS 优化是一种极具前景的解决方案。

## 英文关键词

High-Level Synthesis (HLS) ; Design Space Exploration (DSE) ; FPGA Accelerators ; Auto-tuning ; Data-driven Optimization

## 中文关键词

高层次综合（HLS）；设计空间探索（DSE）；FPGA 加速器；自动调优；数据驱动优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
