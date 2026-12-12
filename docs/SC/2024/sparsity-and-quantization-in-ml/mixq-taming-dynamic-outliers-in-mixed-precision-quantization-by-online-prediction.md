---
title: "MIXQ: Taming Dynamic Outliers in Mixed-Precision Quantization by Online Prediction"
description: "SC 2024 · Sparsity and Quantization in ML · MIXQ：通过在线预测驾驭混合精度量化中的动态离群值"
tags:
  - "SC2024"
  - "Algorithms"
  - "Artificial Intelligence/Machine Learning"
  - "Heterogeneous Computing"
---

# MIXQ: Taming Dynamic Outliers in Mixed-Precision Quantization by Online Prediction

**中文标题：** MIXQ：通过在线预测驾驭混合精度量化中的动态离群值

**所属 Session：** [Sparsity and Quantization in ML](index.md) · [SC 2024](../index.md)

**作者：** Yidong Chen, Chen Zhang, Rongchao Dong, Haoyuan Zhang, Yonghua Zhang, Zhonghua Lu, Jidong Zhai

**来源：** SC 2024，pp. 1161–1175；[DOI](https://doi.org/10.1109/SC41406.2024.00080)

## 英文摘要

Mixed-precision quantization has shown to be a promising method for enhancing the efficiency of LLMs. This technique boosts computational efficiency by processing most values with low-precision, high-throughput compute units and maintains accuracy by processing outliers in high-precision. However, due to the dynamic, irregular, and sparse nature of outliers, this approach is far from using hardware efficiently. In this work, we propose MixQ, an efficient mixed-precision quantization system. Through our in-depth analysis of outlier distribution, we introduce a locality-based outlier prediction algorithm that can predict all outliers of 95.8% of tokens. Based on this accurate prediction, we propose a quantization ahead of detection (QAD) technique that can verify the correctness of prediction. A new data structure is proposed for efficient outlier processing. Evaluation shows that MixQ achieves 1.52× and 1.78× speedup over FP16 and Bitsandbytes on 8-bit quantization; plus 1.48×, 1.93× and 6× speedup over QUIK, FP16, and AWQ on 4-bit quantization.

## 中文摘要

混合精度量化已被证明是提升 LLM 效率的一种有前景的方法。该技术通过用低精度、高吞吐的计算单元处理大多数数值来提升计算效率，并通过以高精度处理离群值来保持精度。然而，由于离群值具有动态、不规则且稀疏的特性，这种方法远未能高效利用硬件。在本工作中，我们提出 MixQ，一个高效的混合精度量化系统。通过对离群值分布的深入分析，我们引入了一种基于局部性的离群值预测算法，可预测 95.8% 的 token 的全部离群值。基于这一准确预测，我们提出了量化先于检测（QAD）技术，可验证预测的正确性。我们还提出了一种新的数据结构以高效处理离群值。评测表明，MixQ 在 8 位量化下相较 FP16 和 Bitsandbytes 分别取得 1.52× 和 1.78× 的加速；在 4 位量化下相较 QUIK、FP16 和 AWQ 分别取得 1.48×、1.93× 和 6× 的加速。

## 英文关键词

Mixed-Precision, Dynamic Outlier, Enhancing Throughput

## 中文关键词

混合精度；动态离群值；提升吞吐量

[返回 Sparsity and Quantization in ML](index.md) · [SC 2024 主页](../index.md)
