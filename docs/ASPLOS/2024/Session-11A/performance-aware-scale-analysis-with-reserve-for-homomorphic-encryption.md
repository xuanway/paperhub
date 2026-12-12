---
title: "Performance-aware Scale Analysis with Reserve for Homomorphic Encryption"
description: "ASPLOS 2024 · Session 11A · 面向同态加密的性能感知预留式尺度分析"
tags:
  - "ASPLOS2024"
  - "Homomorphic encryption"
  - "CKKS"
  - "Scale management"
---

# Performance-aware Scale Analysis with Reserve for Homomorphic Encryption

**中文标题：** 面向同态加密的性能感知预留式尺度分析

**所属 Session：** [Session 11A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yongwoo Lee, Seonyoung Cheon, Dongkwan Kim, Dongyoon Lee, Hanjun Kim

**来源：** ASPLOS 2024 第 1 卷，pp. 302–317；[DOI](https://doi.org/10.1145/3617232.3624870)

## 英文摘要

Thanks to the computation ability on encrypted data and the efficient fixed-point execution, the RNS-CKKS fully homomorphic encryption (FHE) scheme is a promising solution for privacy-preserving machine learning services. However, writing an efficient RNS-CKKS program is challenging due to its manual scale management requirement. Each ciphertext has a scale value with its maximum scale capacity. Since each RNS-CKKS multiplication increases the scale, programmers should properly rescale a ciphertext by reducing the scale and capacity together. Existing compilers reduce the programming burden by automatically analyzing and managing the scales of ciphertexts, but they either conservatively rescale ciphertexts and thus give up further optimization opportunities, or require time-consuming scale management space exploration. This work proposes a new performance-aware static scale analysis for an RNS-CKKS program, which generates an efficient scale management plan without expensive space exploration. This work analyzes the scale budget, called “reserve”, of each ciphertext in a backward manner from the end of a program and redistributes the budgets to the ciphertexts, thus enabling performance-aware scale management. This work also designs a new type system for the proposed scale analysis and ensures the correctness of the analysis result. This work achieves 41.8% performance improvement over EVA that uses conservative static scale analysis. It also shows similar performance improvement to exploration-based Hecate yet with 15526× faster scale management time.

## 中文摘要

得益于在加密数据上的计算能力以及高效的定点数执行，RNS-CKKS 全同态加密（FHE）方案是隐私保护机器学习服务的一个有前景的解决方案。然而，由于其手动尺度管理的要求，编写高效的 RNS-CKKS 程序颇具挑战。每个密文都有一个尺度值以及其最大尺度容量。由于每次 RNS-CKKS 乘法都会增大尺度，程序员必须通过同时降低尺度与容量来恰当地对密文重缩放（rescale）。现有编译器通过自动分析与管理密文尺度来减轻编程负担，但它们要么保守地对密文重缩放从而放弃进一步的优化机会，要么需要耗时的尺度管理空间探索。本工作为 RNS-CKKS 程序提出一种新的性能感知静态尺度分析，它无需昂贵的空间探索即可生成高效的尺度管理计划。本工作以从程序末尾向前的反向方式分析每个密文的尺度预算，称之为“预留”（reserve），并把预算重新分配给各密文，从而实现性能感知的尺度管理。本工作还为所提出的尺度分析设计了一种新的类型系统，并确保分析结果的正确性。相较使用保守静态尺度分析的 EVA，本工作取得了 41.8% 的性能提升。它也展现出与基于探索的 Hecate 相似的性能提升，同时尺度管理时间快 15526×。

## 英文关键词

Homomorphic encryption ; CKKS ; Scale management ; Static analysis ; Reserve ; Compiler ; Privacy-preserving machine learning

## 中文关键词

同态加密；CKKS；尺度管理；静态分析；预留；编译器；隐私保护机器学习

[返回 Session 11A](index.md) · [ASPLOS 2024 主页](../index.md)