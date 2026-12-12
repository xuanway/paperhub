---
title: "ZKML: An Optimizing System for ML Inference in Zero-Knowledge Proofs"
description: "EuroSys 2024 · Session F · ZKML：面向零知识证明中机器学习推理的优化系统"
tags:
  - "EuroSys2024"
  - "zero-knowledge proofs"
  - "ZK-SNARKs"
  - "optimizing compiler"
---

# ZKML: An Optimizing System for ML Inference in Zero-Knowledge Proofs

**中文标题：** ZKML：面向零知识证明中机器学习推理的优化系统

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Bing-Jyue Chen（UIUC）；Suppakit Waiwitlikhit（Stanford）；Ion Stoica（UC Berkeley）；Daniel Kang（UIUC）

**来源：** EuroSys 2024，pp. 560–574；[DOI](https://doi.org/10.1145/3627703.3650088)

## 英文摘要

Machine learning (ML) is increasingly used behind closed systems and APIs to make important decisions. Forexample, social media uses ML-based recommendation algorithms to decide what to show users, and millions of people pay to use ChatGPT for information every day. Because ML is deployed behind these closed systems, there are increasing calls for transparency, such as releasing model weights. However, these service providers have legitimate reasons not to release this information, including for privacy and trade secrets. To bridge this gap, recent work has proposed using zero-knowledge proofs (specifically a form called ZK-SNARKs) for certifying computation with private models but has only been applied to unrealistically small models. In thiswork, we present the first framework, ZKML, to produce ZK-SNARKs for realistic ML models, including state-of-the-art vision models, a distilled GPT-2, and the ML model powering Twitter's recommendations. We accomplish this by designing an optimizing compiler from TensorFlow to circuits in the halo2 ZK-SNARK proving system. There are many equivalent ways to implement the same operations within ZK-SNARK circuits, and these design choices can affect performance by 24×. To efficiently compile ML models, ZKML contains two parts: gadgets (efficient constraints for low-level operations) and an optimizer to decide how to lay out the gadgets within a circuit. Combined, these optimizations enable proving on a wider range of models, faster proving, faster verification, and smaller proofs compared to prior work. Interesting tweets? ML model M' (e.g., Twitter recommender) w/o ZKML ZKML or or ? By Twitter employees ML model M (e.g., Twitter recommender) w/ ZKML ZK is cool ZK is cool +ZKML Proof Interesting tweets? M (the user-expected model) M' (another model) ML-enabled web service Figure 1. Example use of ZKML in verifying that tweets are ranked honestly from Twitter.

## 中文摘要

机器学习（ML）正越来越多地被用于封闭系统与 API 之后，以做出重要决策。例如，社交媒体使用基于 ML 的推荐算法来决定向用户展示什么，而每天有数百万人付费使用 ChatGPT 获取信息。由于 ML 部署在这些封闭系统之后，要求提高透明度的呼声日益增多，例如公开模型权重。然而，这些服务提供者有正当的理由不公开这些信息，包括隐私与商业秘密方面的原因。为弥合这一差距，近期工作提出使用零知识证明（具体是一种称为 ZK-SNARKs 的形式）来对私有模型的计算进行认证，但此前仅被应用于不切实际的小模型。在本工作中，我们提出首个框架 ZKML，可为真实的 ML 模型生成 ZK-SNARKs，包括最先进的视觉模型、一个蒸馏版 GPT-2，以及驱动 Twitter 推荐系统的 ML 模型。我们通过设计一个从 TensorFlow 到 halo2 ZK-SNARK 证明系统中电路的优化编译器来实现这一点。在 ZK-SNARK 电路内实现相同的操作有许多等价的方式，而这些设计选择可能使性能相差 24×。为了高效地编译 ML 模型，ZKML 包含两个部分：gadget（面向底层操作的高效约束）和一个优化器，用于决定如何在电路内布局这些 gadget。这些优化结合起来，与先前的工作相比，使得能够在更广泛的模型上进行证明、证明更快、验证更快，且证明更小。图 1：ZKML 用于验证推文是否由 Twitter 被诚实地排序的一个示例用法（图中对比了模型 M 与另一模型 M′ 在无 ZKML 与有 ZKML 两种情况下的差异）。

## 英文关键词

zero-knowledge proofs; ZK-SNARKs; optimizing compiler; ML inference; circuit

## 中文关键词

零知识证明；ZK-SNARKs；优化编译器；机器学习推理；电路

> 原论文未提供 Keywords 字段，以上 5 个关键词依摘要内容选取。

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
