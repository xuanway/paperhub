---
title: "Accelerating Zero-Knowledge Proofs Through Hardware-Algorithm Co-Design"
description: "MICRO 2024 · Session 3B · NoCap：通过硬件—算法协同设计加速零知识证明"
tags:
  - "MICRO2024"
  - "Zero-Knowledge Proofs"
  - "Hardware Acceleration"
  - "Verifiable Computation"
---

# Accelerating Zero-Knowledge Proofs Through Hardware-Algorithm Co-Design

**中文标题：** NoCap：通过硬件—算法协同设计加速零知识证明

**所属 Session：** [Session 3B](index.md) · [MICRO 2024](../index.md)

**最佳论文相关信息：** Best Paper Candidate（最佳论文候选）· [官方日程](https://www.microarch.org/micro57/program/)

**作者：** Nikola Samardzic, Simon Langowski, Srinivas Devadas, Daniel Sanchez

**来源：** MICRO 2024，pp. 366–379；[DOI](https://doi.org/10.1109/MICRO61859.2024.00035)

## 英文摘要

Zero-Knowledge Proofs (ZKPs) are a cryptographic tool that enables one party (a prover) to prove to another (a verifier) that a statement is true, without requiring the prover to disclose any data to the verifier. ZKPs have many use cases, such as letting clients delegate computation to servers with cryptographic correctness guarantees, while enabling the server to use secret data in these computations. ZKP applications span verifiable machine learning (ML) and databases, online auctions, electronic voting, and blockchains. While ZKPs are already widely used in blockchains, the prohibitive costs of proof generation limit them to proving very simple computations. We present a novel accelerator, NoCap, that leverages hardware-algorithm co-design to achieve transformative speedups. NoCap generates proofs 586× faster than a 32-core CPU, and 41× faster than PipeZK, a state-of-the-art ZKP accelerator. We leverage recent algorithmic developments to achieve these speedups: we identify and combine two recent hash-based ZKP algorithms, Orion and Spartan, which have similar performance on CPUs to the ZKPs targeted by prior accelerators, but are much more amenable to hardware acceleration. Though these algorithms result in larger proofs, we show that the end-to-end speedups (including prover time, proof transmission, and verification time) more than justify this size increase. We contribute a novel hardware organization to exploit these acceleration opportunities: NoCap is a programmable vector processor with functional units tailored to the needs of hash-based ZKPs. We also contribute a co-designed implementation of the Spartan+Orion ZKP tailored to accelerators, with optimizations that improve parallelism and reduce memory traffic. As a result, NoCap achieves speedups that enable new use cases for ZKP.

## 中文摘要

零知识证明（ZKP）是一种密码学工具，使一方（证明者）能够向另一方（验证者）证明某命题为真，而无需向验证者披露任何数据。ZKP 有众多用途，例如让客户端把计算委托给服务器同时获得密码学正确性保证，并使服务器能在这些计算中使用秘密数据。ZKP 应用涵盖可验证机器学习与数据库、在线拍卖、电子投票与区块链。虽然 ZKP 已在区块链中广泛使用，但证明生成的高昂成本使其只能用于证明非常简单的计算。本文提出新颖的加速器 NoCap，借助硬件—算法协同设计取得变革性加速：NoCap 生成证明比 32 核 CPU 快 586×，比最先进的 ZKP 加速器 PipeZK 快 41×。我们利用近期的算法进展实现这些加速：识别并组合两种最新的基于哈希的 ZKP 算法 Orion 与 Spartan，它们在 CPU 上的性能与此前加速器所针对的 ZKP 相当，但更适合硬件加速。尽管这些算法产生更大的证明，我们表明端到端加速（含证明者时间、证明传输与验证时间）足以抵消证明尺寸的增加。我们提出新颖的硬件组织以利用这些加速机会：NoCap 是一个可编程向量处理器，其功能单元针对基于哈希的 ZKP 需求量身定制。我们还提出一项面向加速器定制的 Spartan+Orion ZKP 协同设计实现，其优化提升了并行度并降低了内存流量。由此，NoCap 取得的加速使 ZKP 的新用例成为可能。

## 英文关键词

Zero-Knowledge Proofs; hardware acceleration; verifiable computation

## 中文关键词

零知识证明；硬件加速；可验证计算

[返回 Session 3B](index.md) · [MICRO 2024 主页](../index.md)
