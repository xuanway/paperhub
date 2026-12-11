---
title: "Gemini: Mapping and Architecture Co-exploration for Large-scale DNN Chiplet Accelerators"
description: "HPCA 2024 · Accelerators & Memory Systems"
tags:
  - "HPCA2024"
  - "Accelerators & Memory Systems"
---

# Gemini: Mapping and Architecture Co-exploration for Large-scale DNN Chiplet Accelerators

**作者：** Jingwei Cai, Yuchen Wei, Zhanhong Tan, Guiming Shi（Tsinghua University）；Zuotong Wu, Sen Peng（Xi'an Jiaotong University / IIISCT）；Mingyu Gao（Tsinghua University / Shanghai AI Laboratory）；Kaisheng Ma（Tsinghua University）

**会议：** HPCA 2024，pp. 156–171；[DOI](https://doi.org/10.1109/HPCA57654.2024.00022)

---

## 中文标题

Gemini：面向大规模 DNN 芯粒加速器的映射与架构协同探索

## 英文摘要

Chiplet technology enables the integration of an increasing number of transistors on a single accelerator with higher yield in the post-Moore era, addressing the immense computational demands arising from rapid AI advancements. However, it also introduces more expensive packaging costs and costly Die-to-Die (D2D) interfaces, which require more area, consume higher power, and offer lower bandwidth than on-chip interconnects. Maximizing the benefits and minimizing the drawbacks of chiplet technology is crucial for developing large-scale DNN chiplet accelerators, which poses challenges to both architecture and mapping. Despite its importance in the post-Moore era, methods to address these challenges remain scarce.

To bridge the gap, we first propose a layer-centric encoding method to encode Layer-Pipeline (LP) spatial mapping for large-scale DNN inference accelerators and depict the optimization space of it. Based on it, we analyze the unexplored optimization opportunities within this space, which play a more crucial role in chiplet scenarios. Based on the encoding method and a highly configurable and universal hardware template, we propose an architecture and mapping co-exploration framework, Gemini, to explore the design and mapping space of large-scale DNN chiplet accelerators while taking monetary cost (MC), performance, and energy efficiency into account. Compared to the state-of-the-art (SOTA) Simba architecture with SOTA Tangram LP Mapping, Gemini's co-optimized architecture and mapping achieve, on average, 1.98× performance improvement and 1.41× energy efficiency improvement simultaneously across various DNNs and batch sizes, with only a 14.3% increase in monetary cost. Moreover, we leverage Gemini to uncover intriguing insights into the methods for utilizing chiplet technology in architecture design and mapping DNN workloads under chiplet scenarios. The Gemini framework is open-sourced at https://github.com/SET-Scheduling-Project/GEMINI-HPCA2024.

## 中文摘要

芯粒（chiplet）技术使后摩尔时代能够在单个加速器上以更高良率集成数量不断增长的晶体管，从而应对 AI 快速发展带来的巨大算力需求。然而，它也引入了更昂贵的封装成本与代价高昂的裸片间（Die-to-Die，D2D）接口——这类接口相比片上互连需要更多面积、消耗更高功耗且带宽更低。最大化芯粒技术的收益并最小化其弊端，对开发大规模 DNN 芯粒加速器至关重要，这对架构与映射两方面都构成挑战。尽管在后摩尔时代意义重大，应对这些挑战的方法仍然稀缺。

为填补这一空白，我们首先提出一种以层为中心的编码方法，用于编码大规模 DNN 推理加速器的层流水线（Layer-Pipeline，LP）空间映射，并刻画其优化空间。基于此，我们分析了该空间中尚未被探索的优化机会——这些机会在芯粒场景下作用更为关键。基于该编码方法与一个高度可配置的通用硬件模板，我们提出架构与映射协同探索框架 Gemini，在兼顾货币成本（MC）、性能与能效的前提下，探索大规模 DNN 芯粒加速器的设计与映射空间。相比采用最先进 Tangram LP 映射的最先进 Simba 架构，Gemini 协同优化后的架构与映射在多种 DNN 与批尺寸下平均同时取得 1.98× 的性能提升与 1.41× 的能效提升，而货币成本仅增加 14.3%。此外，我们借助 Gemini 揭示了若干关于如何在芯粒场景下利用芯粒技术进行架构设计与 DNN 工作负载映射的有益洞见。Gemini 框架已在 https://github.com/SET-Scheduling-Project/GEMINI-HPCA2024 开源。

## 英文关键词

Chiplet; Deep Neural Network; Accelerator; Mapping; Design Space Exploration

## 中文关键词

芯粒；深度神经网络；加速器；映射；设计空间探索

[返回 Session 2A](index.md) · [HPCA 2024 主页](../index.md)
