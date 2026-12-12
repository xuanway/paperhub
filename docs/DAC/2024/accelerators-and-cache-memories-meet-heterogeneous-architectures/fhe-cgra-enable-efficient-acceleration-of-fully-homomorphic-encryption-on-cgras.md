---
title: "FHE-CGRA: Enable Efficient Acceleration of Fully Homomorphic Encryption on CGRAs"
description: "DAC 2024 · Accelerators and Cache Memories Meet Heterogeneous Architectures · FHE-CGRA：在 CGRA 上实现全同态加密的高效加速"
tags:
  - "DAC2024"
  - "Fully homomorphic encryption"
  - "Reconfigurable architectures"
  - "Hardware acceleration"
---

# FHE-CGRA: Enable Efficient Acceleration of Fully Homomorphic Encryption on CGRAs

**中文标题：** FHE-CGRA：在 CGRA 上实现全同态加密的高效加速

**所属 Session：** [Accelerators and Cache Memories Meet Heterogeneous Architectures](index.md) · [DAC 2024](../index.md)

**作者：** Miaomiao Jiang, Yilan Zhu, Honghui You, Cheng Tan, Zhaoying Li, Jiming Xu, Lei Ju

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a334；[DOI](https://doi.org/10.1145/3649329.3656536)

## 英文摘要

Fully Homomorphic Encryption (FHE) is an attractive privacy-preserving technique that allows computation directly on encrypted data without decryption. However, it incurs significant performance and memory costs due to intensive computations. In this work, we investigate the execution of FHE-enabled machine learning (ML) applications. We show that the runtime hardware reconfigurability of the underlying execution units of homomorphic operations is highly desirable for efficient hardware resource utilization during FHE-ML execution, due to the changing FHE encryption variants across different ML stages (e.g., the multiplicative level of the ciphertext) and corresponding optimal execution unit design. Based on the observation, we propose FHE-CGRA, a coarse-grained reconfigurable architecture (CGRA) acceleration framework with an MLIR-based compiler toolchain for end-to-end homomorphic applications. The experiment shows that FHE-CGRA achieves up-to 8.15× speedup against a conventional CGRA baseline for accelerating the inference of FHE-encrypted convolution neural network (FHE-CNN) models, and up-to 16.48× power efficiency w.r.t. the state-of-the-art FPGA-based FHE-CNN accelerator design.

## 中文摘要

全同态加密（FHE）是一种颇具吸引力的隐私保护技术，它允许直接在加密数据上进行计算而无需解密。然而，由于计算密集，它带来了显著的性能与内存开销。在本工作中，我们研究了支持 FHE 的机器学习（ML）应用的执行过程。我们表明，由于不同 ML 阶段中 FHE 加密变体的变化（例如密文的乘法层级）以及相应的最优执行单元设计，同态运算底层执行单元的运行时硬件可重构性对于 FHE-ML 执行期间高效的硬件资源利用而言极为可取。基于这一观察，我们提出了 FHE-CGRA，一种粗粒度可重构架构（CGRA）加速框架，并配有基于 MLIR 的编译器工具链，面向端到端的同态应用。实验表明，在加速 FHE 加密卷积神经网络（FHE-CNN）模型的推理时，FHE-CGRA 相较传统 CGRA 基线可获得高达 8.15× 的加速；相较于最先进的基于 FPGA 的 FHE-CNN 加速器设计，其能效可高达 16.48×。

## 英文关键词

Fully homomorphic encryption ; Reconfigurable architectures ; Hardware acceleration ; CGRA Mapping ; Design flow

## 中文关键词

全同态加密；可重构架构；硬件加速；CGRA 映射；设计流程

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
