---
title: "C4CAM: A Compiler for CAM-based In-memory Accelerators"
description: "ASPLOS 2024 · Session 5A · C4CAM：面向基于 CAM 的内存内加速器的编译器"
tags:
  - "ASPLOS2024"
  - "content-addressable memory"
  - "in-memory computing"
  - "compiler"
---

# C4CAM: A Compiler for CAM-based In-memory Accelerators

**中文标题：** C4CAM：面向基于 CAM 的内存内加速器的编译器

**所属 Session：** [Session 5A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hamid Farzaneh, Joao Paulo Cardoso De Lima, Mengyuan Li, Asif Ali Khan, Xiaobo Sharon Hu, Jeronimo Castrillon

**来源：** ASPLOS 2024 第 3 卷，pp. 164–177；[DOI](https://doi.org/10.1145/3620666.3651386)

## 英文摘要

Machine learning and data analytics applications increasingly suffer from the high latency and energy consumption of conventional von Neumann architectures. Recently, several in-memory and near-memory systems have been proposed to overcome this von Neumann bottleneck. Platforms based on content-addressable memories (CAMs) are particularly interesting due to their efficient support for the search-based operations that form the foundation for many applications, including K-nearest neighbors (KNN), high-dimensional computing (HDC), recommender systems, and one-shot learning among others. Today, these platforms are designed by hand and can only be programmed with low-level code, accessible only to hardware experts. In this paper, we introduce C4CAM, the first compiler framework to quickly explore CAM configurations and seamlessly generate code from high-level Torch-Script code. C4CAM employs a hierarchy of abstractions that progressively lowers programs, allowing code transformations at the most suitable abstraction level. Depending on the type and technology, CAM arrays exhibit varying latencies and power profiles. Our framework allows analyzing the impact of such differences in terms of system-level performance and energy consumption, and thus supports designers in selecting appropriate designs for a given application.

## 中文摘要

机器学习和数据分析应用日益受到传统冯·诺依曼架构高延迟与高能耗的困扰。近来已提出若干内存内（in-memory）与近内存（near-memory）系统以克服这一冯·诺依曼瓶颈。基于内容可寻址存储器（CAM）的平台尤其令人关注，因为它们对构成许多应用基础的搜索类操作（包括 K 近邻（KNN）、高维计算（HDC）、推荐系统和单样本学习等）提供高效支持。如今这些平台靠手工设计，且只能用底层代码编程，仅对硬件专家开放。本文介绍 C4CAM，这是首个能够快速探索 CAM 配置并从高层 Torch-Script 代码无缝生成代码的编译器框架。C4CAM 采用分层抽象，逐步下降程序，从而允许在最合适的抽象层次进行代码变换。依类型与工艺不同，CAM 阵列表现出不同的延迟与功耗特征。我们的框架允许分析这些差异在系统级性能与能耗方面的影响，从而帮助设计者为给定应用选择合适的方案。

## 英文关键词

content-addressable memory ; in-memory computing ; compiler ; Torch-Script ; hardware-software co-design

## 中文关键词

内容可寻址存储器；内存内计算；编译器；Torch-Script；软硬件协同设计

[返回 Session 5A](index.md) · [ASPLOS 2024 主页](../index.md)