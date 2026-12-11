---
title: "Surf-Deformer: Mitigating Dynamic Defects on Surface Code via Adaptive Deformation"
description: "MICRO 2024 · Session 5B · Surf-Deformer：通过自适应形变缓解表面码的动态缺陷"
tags:
  - "MICRO2024"
  - "Quantum Error Correction"
  - "Dynamic Defect"
---

# Surf-Deformer: Mitigating Dynamic Defects on Surface Code via Adaptive Deformation

**中文标题：** Surf-Deformer：通过自适应形变缓解表面码的动态缺陷

**所属 Session：** [Session 5B](index.md) · [MICRO 2024](../index.md)

**作者：** Keyi Yin, Xiang Fang, Travis S. Humble, Ang Li, Yunong Shi, Yufei Ding

**来源：** MICRO 2024，pp. 750–764；[DOI](https://doi.org/10.1109/MICRO61859.2024.00061)

## 英文摘要

In this paper, we introduce Surf-Deformer, a code deformation framework that seamlessly integrates adaptive defect mitigation functionality into the current surface code workflow. It crafts several basic deformation instructions based on fundamental gauge transformations, which can be combined to explore a larger design space than previous methods. This enables more optimized deformation processes tailored to specific defect situations, restoring the QEC capability of deformed codes more efficiently with minimal qubit resources. Additionally, we design an adaptive code layout that accommodates our defect mitigation strategy while ensuring efficient execution of logical operations. Our evaluation shows that Surf-Deformer outperforms previous methods by significantly reducing the end-to-end failure rate of various quantum programs by 35× to 70×, while requiring only about 50% of the qubit resources compared to the previous method to achieve the same level of failure rate. Ablation studies show that Surf-Deformer surpasses previous defect removal methods in preserving QEC capability and facilitates surface code communication by achieving nearly optimal throughput.

## 中文摘要

本文提出 Surf-Deformer——一个将自适应缺陷缓解功能无缝集成到现有表面码工作流的码形变（code deformation）框架。它基于基本的规范变换（gauge transformation）构造出若干基础形变指令，这些指令可以组合，从而探索比此前方法更大的设计空间。这使得形变过程能够针对具体缺陷情形做更优化的定制，以最少的量子比特资源更高效地恢复形变后码的 QEC 能力。此外，我们设计了一种自适应码布局，既适配我们的缺陷缓解策略，又保证逻辑操作的高效执行。评估表明，Surf-Deformer 显著优于此前方法：将多种量子程序的端到端失败率降低 35×–70×，而达到同等失败率水平所需的量子比特资源仅为此前方法的约 50%。消融研究表明，Surf-Deformer 在保持 QEC 能力方面优于此前的缺陷移除方法，并通过近乎最优的吞吐促进了表面码通信。

## 英文关键词

Quantum Error Correction; Dynamic Defect

## 中文关键词

量子纠错；动态缺陷

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13751243](https://doi.org/10.5281/zenodo.13751243)（Apache 2.0 许可）
- 软件依赖仓库归档：[https://zenodo.org/records/13310351](https://zenodo.org/records/13310351)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5B](index.md) · [MICRO 2024 主页](../index.md)
