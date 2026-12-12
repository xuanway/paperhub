---
title: "VAE-HDC: Efficient and Secure Hyper-dimensional Encoder Leveraging Variation Analog Entropy"
description: "DAC 2024 · Where Analog, Digital, and ML/AI Meet! · VAE-HDC：利用变化型模拟熵的高效安全超维编码器"
tags:
  - "DAC2024"
  - "Hyperdimensional Computation"
  - "Physical Unclonable Function"
  - "Analog Computation"
---

# VAE-HDC: Efficient and Secure Hyper-dimensional Encoder Leveraging Variation Analog Entropy

**中文标题：** VAE-HDC：利用变化型模拟熵的高效安全超维编码器

**所属 Session：** [Where Analog, Digital, and ML/AI Meet!](index.md) · [DAC 2024](../index.md)

**作者：** Boyang Cheng, Jianbo Liu, Steven Davis, Zephan M. Enciso, Yiyang Zhang, Ningyuan Cao

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a307；[DOI](https://doi.org/10.1145/3649329.3658486)

## 英文摘要

Hyperdimensional computing (HDC) is a bio-inspired machine learning paradigm utilizing hyperdimensional spaces for data representation. HDC significantly improves the ability to learn from sparse data and enhances noise robustness, and also enables parallel computation. Despite these advantages, HDC's reliance on high dimensionality and operational simplicity can lead to increased hardware costs and potential security vulnerabilities. This paper introduces a novel HDC encoding strategy using variation-based analog entropy (VAE), aiming to reduce memory footprint, lower power/energy consumption, and enhance security with physicallyunclonable entropy generation. The VAE cell, with high entropy robustness (30.23 − 57.76 dB SNR) and a small footprint (10 transistors), allows HDC to achieve a 14 .3×reduction in vector dimensions, a 4.4× decrease in unit entropy cell area, and a 2% increase in accuracy compared to binary/multi-bit HDC. These benefits lead to a 1.3 − 4.4× area and a 327× leakage power reduction when compared to an SRAM baseline. We have designed custom low-power circuits that enable end-to-end analog entropy storage, distribution management, binding, permutation, and bundling. This analog implementation prevents data conversion during feature vector encoding, thereby significantly enhancing energy efficiency (48.5𝑛𝐽 per query). Furthermore, with hardware-secured basis vectors, data security is significantly improved, as evidenced by the markedly degraded visual distinguish-ability of retrieved image data and maximum of 11 dB lower PSNR.

## 中文摘要

超维计算（hyperdimensional computing，HDC）是一种受生物启发的机器学习范式，它利用超维空间进行数据表示。HDC 显著提升了从稀疏数据中学习的能力，增强了噪声鲁棒性，并且能够支持并行计算。尽管具有这些优势，HDC 对高维度与运算简洁性的依赖也可能导致硬件成本增加以及潜在的安全隐患。本文提出了一种新颖的 HDC 编码策略，使用基于变化量的模拟熵（variation-based analog entropy，VAE），旨在降低存储占用、降低功耗/能耗，并通过物理不可克隆的熵生成来增强安全性。VAE 单元具有高熵鲁棒性（30.23 − 57.76 dB SNR）和小面积（10 个晶体管），使 HDC 相比二值/多位 HDC 实现了 14.3× 的向量维度缩减、4.4× 的单位熵单元面积下降以及 2% 的准确率提升。与 SRAM 基线相比，这些优势带来了 1.3 − 4.4× 的面积缩减以及 327× 的漏电功耗降低。我们设计了定制低功耗电路，以支持端到端的模拟熵存储、分布管理、绑定（binding）、置换（permutation）与捆绑（bundling）。这种模拟实现避免了特征向量编码过程中的数据转换，从而显著提升能效（每次查询 48.5 nJ）。此外，借助硬件保护的基向量（basis vector），数据安全性得到显著改善，具体表现为所检索图像数据的视觉可辨识度明显下降，PSNR 最多降低 11 dB。

## 英文关键词

Hyperdimensional Computation ; Physical Unclonable Function ; Analog Computation ; Variation Analog Computation ; Probabilistic Computation

## 中文关键词

超维计算；物理不可克隆函数；模拟计算；变化型模拟计算；概率计算

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
