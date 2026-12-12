---
title: "Lifting Micro-Update Models from RTL for Formal Security Analysis"
description: "ASPLOS 2024 · Session 4D · 从 RTL 中提取微更新模型以进行形式化安全分析"
tags:
  - "ASPLOS2024"
  - "micro-update models"
  - "formal security analysis"
  - "RTL"
---

# Lifting Micro-Update Models from RTL for Formal Security Analysis

**中文标题：** 从 RTL 中提取微更新模型以进行形式化安全分析

**所属 Session：** [Session 4D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Adwait Godbole, Kevin Cheang, Yatin A. Manerkar, Sanjit A. Seshia

**来源：** ASPLOS 2024 第 2 卷，pp. 631–648；[DOI](https://doi.org/10.1145/3620665.3640418)

## 英文摘要

Hardware execution attacks exploit subtle microarchitectural interactions to leak secret data. While checking programs for the existence of such attacks is essential, verification of software against the full hardware implementation does not scale. Verification using abstract formal models of the hardware can help provide strong security guarantees while leveraging abstraction to achieve scalability. However, handwriting accurate abstract models is tedious and error-prone. Hence, we need techniques to generate models that enable sound yet scalable security analysis automatically. In this work, we propose micro-update models as a modelling framework that enables sound and abstract modelling of microarchitectural features. We also develop algorithms to generate micro-update models from RTL semi-automatically. We implement our modelling and generation framework in a prototype tool called PAUL. We evaluate our approach by synthesizing micro-update models for the Sodor5Stage processor and components from the cva6 (Ariane) processor. We demonstrate how these models can be generated hierarchically, thus increasing scalability to larger designs. We observe up to 8× improvement in run time when performing analysis with the generated models as compared to the source RTL.

## 中文摘要

硬件执行攻击利用细微的微体系结构交互来泄漏机密数据。检查程序中是否存在此类攻击至关重要，但针对完整硬件实现来验证软件无法扩展。使用硬件的抽象形式化模型进行验证，可以在借助抽象实现可扩展性的同时提供强有力的安全保障。然而，手工编写精确的抽象模型既繁琐又易错。因此，我们需要能够自动生成模型、从而支持可靠（sound）又可扩展安全分析的技术。在本工作中，我们提出微更新模型（micro-update model），作为一种能够对微体系结构特性进行可靠且抽象建模的建模框架。我们还开发了从 RTL 半自动地生成微更新模型的算法。我们将建模与生成框架实现为一个名为 PAUL 的原型工具。我们通过为 Sodor5Stage 处理器以及 cva6（Ariane）处理器的组件合成微更新模型来评估我们的方法。我们演示了这些模型如何能够分层生成，从而提升对更大规模设计的可扩展性。我们观察到，与源 RTL 相比，使用所生成的模型进行分析时运行时间最多改善 8×。

## 英文关键词

micro-update models ; formal security analysis ; RTL ; microarchitecture ; hardware verification

## 中文关键词

微更新模型；形式化安全分析；RTL；微体系结构；硬件验证

[返回 Session 4D](index.md) · [ASPLOS 2024 主页](../index.md)