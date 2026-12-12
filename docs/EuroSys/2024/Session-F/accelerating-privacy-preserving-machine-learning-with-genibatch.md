---
title: "Accelerating Privacy-Preserving Machine Learning With GeniBatch"
description: "EuroSys 2024 · Session F · GeniBatch：加速隐私保护机器学习"
tags:
  - "EuroSys2024"
  - "privacy-preserving machine learning"
  - "homomorphic encryption"
  - "batch compiler"
---

# Accelerating Privacy-Preserving Machine Learning With GeniBatch

**中文标题：** GeniBatch：加速隐私保护机器学习

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Xinyang Huang, Junxue Zhang, Xiaodian Cheng（Hong Kong University of Science and Technology）；Hong Zhang（University of Waterloo）；Yilun Jin, Shuihai Hu（The Hong Kong University of Science and Technology）；Han Tian, Kai Chen（Hong Kong University of Science and Technology）

**来源：** EuroSys 2024，pp. 489–504；[DOI](https://doi.org/10.1145/3627703.3629563)

## 英文摘要

Cross-silo privacy-preserving machine learning (PPML) adopts Partial Homomorphic Encryption (PHE) for secure data combination and high-quality model training across multiple organizations (e.g., medical and financial). However, PHE introduces significant computation and communication overheads due to data inflation. Batch optimization is an encouraging direction to mitigate the problem by compressing multiple data into a single ciphertext. While promising, it is impractical for a large number of cross-silo PPML applications due to the limited vector operations support and severe data corruption. In this paper, we present GeniBatch, a batch compiler that translates a PPML program with PHE into an efficient program with batch optimization. GeniBatch adopts a set of conversion rules to allow PHE programs involving all vector operations required in cross-silo PPML and ensures end-to-end result consistency before/after compiling. By proposing bit-reserving algorithms, GeniBatch avoids bit-overflow for the correctness of compiled programs and maximizes the compression ratio. We have integrated GeniBatch into FATE, a representative cross-silo PPML framework, and provided SIMD APIs to harness hardware acceleration. Experiments across six popular applications show that GeniBatch achieves up to 22.6× speedup and reduces network traffic by 5.4× 23.8× for generic cross-silo PPML applications.

## 中文摘要

跨机构（cross-silo）隐私保护机器学习（PPML）采用部分同态加密（PHE）来实现多个组织（例如医疗与金融机构）之间的安全数据组合与高质量模型训练。然而，由于数据膨胀，PHE 带来了显著的计算与通信开销。批处理优化是一个令人鼓舞的方向，它通过将多条数据压缩进单个密文来缓解这一问题。尽管前景可期，但由于向量操作支持有限以及严重的数据损坏问题，对于大量的跨机构 PPML 应用而言它并不实用。本文提出 GeniBatch，一个批处理编译器，它将使用 PHE 的 PPML 程序转换为带批处理优化的高效程序。GeniBatch 采用一组转换规则，使 PHE 程序能够涵盖跨机构 PPML 所需的全部向量操作，并保证编译前后端到端结果的一致性。通过提出比特保留（bit-reserving）算法，GeniBatch 避免了比特溢出以保证编译所得程序的正确性，同时最大化了压缩比。我们已将 GeniBatch 集成到具有代表性的跨机构 PPML 框架 FATE 中，并提供了 SIMD API 以利用硬件加速。在六个流行应用上的实验表明，对于通用的跨机构 PPML 应用，GeniBatch 实现了最高 22.6× 的加速，并将网络流量降低了 5.4× 至 23.8×。

## 英文关键词

privacy-preserving machine learning; homomorphic encryption; batch compiler

## 中文关键词

隐私保护机器学习；同态加密；批处理编译器

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
