---
title: "TSAcc: An Efficient \underline{T}empo-\underline{S}patial Similarity Aware \underline{Acc}elerator for Attention Acceleration"
description: "DAC 2024 · Transforming Transformers: Accelerating Transformer Models for ViT and LLMs · TSAcc：一种面向注意力加速的高效时空相似性感知加速器"
tags:
  - "DAC2024"
  - "attention acceleration"
  - "tempo-spatial similarity"
  - "token prediction"
---

# TSAcc: An Efficient \underline{T}empo-\underline{S}patial Similarity Aware \underline{Acc}elerator for Attention Acceleration

**中文标题：** TSAcc：一种面向注意力加速的高效时空相似性感知加速器

**所属 Session：** [Transforming Transformers: Accelerating Transformer Models for ViT and LLMs](index.md) · [DAC 2024](../index.md)

**作者：** Zhuoran Song, Chunyu Qi, Yuanzheng Yao, Peng Zhou, Yanyi Zi, Nan Wang, Xiaoyao Liang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a67；[DOI](https://doi.org/10.1145/3649329.3655982)

## 英文摘要

Attention-based models provide significant accuracy improvement to Natural Language Processing (NLP) and computer vision (CV) fields at the cost of heavy computational and memory demands. Previous works seek to alleviate the performance bottleneck by removing useless relations for each position. However, their attempts only focus on intra-sentence optimization and overlook the opportunity in the temporal domain. In this paper, we accelerate attention by leveraging the tempo-spatial similarity across successive sentences, given the observation that successive sentences tend to bear high similarity. This is rational owing to many semantic similar words (namely tokens) in the attention-based models. We first propose an online-offline prediction algorithm to identify similar tokens/heads. We then design a recovery algorithm so that we can skip the computation on similar tokens/heads in succeeding sentences and recover their results by copying other tokens/heads features in preceding sentences to reserve accuracy. From the hardware aspect, we propose a specialized architecture TSAcc that includes a prediction engine and recovery engine to translate the computational saving in the algorithm to real speedup. Experiments show that TSAcc can achieve 8.5×, 2.7×, 14.1×, and 64.9× speedup compared to SpAtten, Sanger, 1080TI GPU, and Xeon CPU, with negligible accuracy loss.

## 中文摘要

基于注意力的模型为自然语言处理（NLP）和计算机视觉（CV）领域带来了显著的准确率提升，代价是沉重的计算与内存需求。此前的工作试图通过移除每个位置的无用关系来缓解性能瓶颈。然而，它们的尝试仅关注句子内的优化，忽视了时域中的机会。本文中，我们基于这样一种观察——相邻句子往往具有高度相似性——利用跨连续句子的时空相似性来加速注意力。这是合理的，因为基于注意力的模型中存在许多语义相似的词（即 token）。我们首先提出一种在线-离线预测算法来识别相似的 token/头。然后我们设计了一种恢复算法，从而可以跳过后续句子中相似 token/头的计算，并通过复制前序句子中其他 token/头的特征来恢复其结果，以保持准确率。在硬件层面，我们提出了一种专用架构 TSAcc，它包含预测引擎和恢复引擎，将算法中的计算节省转化为真实加速。实验表明，与 SpAtten、Sanger、1080TI GPU 和 Xeon CPU 相比，TSAcc 分别可实现 8.5×、2.7×、14.1× 和 64.9× 的加速，且准确率损失可忽略。

## 英文关键词

attention acceleration ; tempo-spatial similarity ; token prediction ; result recovery ; specialized accelerator

## 中文关键词

注意力加速；时空相似性；token 预测；结果恢复；专用加速器

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
