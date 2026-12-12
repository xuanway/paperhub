---
title: "InterArch: Video Transformer Acceleration via Inter-Feature Deduplication with Cube-based Dataflow"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · InterArch：通过基于立方体数据流的特征间去重实现视频 Transformer 加速"
tags:
  - "DAC2024"
  - "video transformer"
  - "inter-feature sparsity"
  - "hierarchical deduplication"
---

# InterArch: Video Transformer Acceleration via Inter-Feature Deduplication with Cube-based Dataflow

**中文标题：** InterArch：通过基于立方体数据流的特征间去重实现视频 Transformer 加速

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Xuhang Wang, Zhuoran Song, Xiaoyao Liang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a99；[DOI](https://doi.org/10.1145/3649329.3656237)

## 英文摘要

In the realm of video-oriented tasks, Video Transformer models (VidT), an evolution from vision Transformers (ViT), have demonstrated considerable success. However, their widespread application is constrained by substantial computational demands and high energy consumption. Addressing these limitations and thus improving VidT efficiency has become a hot topic. Current methodologies solve this challenge by dividing a video into several features and applying intra-feature sparsity. However, they neglect the crucial point of inter-feature redundancy and often entail prolonged latency in fine-tuning phases. In response, this paper introduces InterArch, a tailored framework designed to significantly enhance VidT efficiency. We first design a novel inter-feature sparsity algorithm consisting of hierarchical deduplication and recovery. The deduplication phase capitalizes on temporal similarities at both block and element levels, enabling the elimination of redundant computations across features in both coarse-grained and fine-grained manners. To prevent long-latency fine-tuning, we employ a lightweight recovery mechanism that constructs approximate features for the sparsified data. Furthermore, InterArch incorporates a regular dataflow strategy, which consolidates sparse features and effectively translates sparse computations into dense ones. Complementing this, we develop a spatial array architecture equipped with augmented processing elements (PEs), specifically optimized for our proposed dataflow. Extensive experiment results demonstrate that InterArch can achieve satisfactory performance speedups and energy saving.

## 中文摘要

在面向视频的任务领域，视频 Transformer 模型（VidT）作为视觉 Transformer（ViT）的演进，已展现出相当的成功。然而，其广泛应用受到巨大计算需求和高能耗的制约。解决这些限制从而提升 VidT 效率已成为一个热点话题。当前方法通过将视频划分为若干特征并施加特征内稀疏性来应对这一挑战。然而，它们忽略了特征间冗余这一关键点，并且在微调阶段往往带来较长的延迟。为此，本文提出 InterArch，一个为显著提升 VidT 效率而量身定制的框架。我们首先设计了一种新颖的特征间稀疏算法，由分层去重与恢复构成。去重阶段利用块级和元素级的时间相似性，以粗粒度和细粒度两种方式消除特征间的冗余计算。为避免长延迟的微调，我们采用一种轻量级恢复机制，为稀疏化数据构造近似特征。此外，InterArch 引入了规则数据流策略，将稀疏特征整合起来，并有效地把稀疏计算转化为稠密计算。作为补充，我们开发了一种配备增强处理单元（PE）的空间阵列架构，专门针对我们所提出的数据流进行优化。大量实验结果表明，InterArch 能够取得令人满意的性能加速与节能效果。

## 英文关键词

video transformer ; inter-feature sparsity ; hierarchical deduplication ; cube-based dataflow ; spatial array architecture

## 中文关键词

视频 Transformer；特征间稀疏性；分层去重；基于立方体的数据流；空间阵列架构

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
