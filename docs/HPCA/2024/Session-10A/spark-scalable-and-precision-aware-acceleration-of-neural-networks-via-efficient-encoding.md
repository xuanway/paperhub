---
title: "SPARK: Scalable and Precision-Aware Acceleration of Neural Networks via Efficient Encoding"
description: "HPCA 2024 · Accelerator"
tags:
  - "HPCA2024"
  - "Accelerator"
---

# SPARK: Scalable and Precision-Aware Acceleration of Neural Networks via Efficient Encoding

**作者：** Fangxin Liu, Ning Yang, Haomin Li, Zongwu Wang（Shanghai Jiao Tong University / Shanghai Qi Zhi Institute）；Zhuoran Song（Shanghai Jiao Tong University）；Songwen Pei（University of Shanghai for Science and Technology）；Li Jiang（Shanghai Jiao Tong University / Shanghai Qi Zhi Institute）

**会议：** HPCA 2024，pp. 1060–1073；[DOI](https://doi.org/10.1109/HPCA57654.2024.00082)

---

## 中文标题

SPARK：通过高效编码实现神经网络的精度感知可扩展加速

## 英文摘要

Deep Neural Networks (DNNs) have demonstrated remarkable success; however, their increasing model size poses a challenge due to the widening gap between model size and hardware capacity. To address this, model compression techniques have been proposed, but existing compression methods struggle to effectively handle the significant parameter variations (activations and weights) within the model. Moreover, current variance-aware encoding solutions for compression introduce complex logic, leading to limited compression benefits and hardware efficiency. In this context, we present SPARK, a novel algorithm/architecture co-designed solution that utilizes variable-length data representation for local parameter value processing, offering low hardware overhead and high-performance gains. Our key insight is that the high-order part in quantized values are often sparse, allowing us to employ an identity bit to assign the appropriate encoding length, thereby eliminating redundant bit-length footprints. This reduction in data representation based on data characteristics enables a serialized structured data encoding scheme that seamlessly integrates with existing hardware accelerators, such as systolic arrays. We evaluate SPARK-based accelerators against some existing encoding-based accelerator, and our results demonstrate significant improvements. The SPARK-based accelerator achieves up to 4.65× speedup and 74.7% energy reduction, while maintaining superior model accuracy.

## 中文摘要

深度神经网络（DNN）已取得显著成功；然而，随着模型规模与硬件容量之间的差距不断拉大，日益增大的模型体积成为一项挑战。为此，已有模型压缩技术被提出，但现有压缩方法难以有效应对模型内部参数的显著变化（激活值与权重）。此外，当前面向压缩的方差感知编码方案引入了复杂逻辑，导致压缩收益与硬件效率都受限。在此背景下，我们提出 SPARK——一种新颖的算法与架构协同设计方案，利用变长数据表示进行局部参数值处理，兼具低硬件开销与高性能收益。我们的关键洞见是：量化值中的高位部分往往是稀疏的，这使我们能够使用一个标识位来指定合适的编码长度，从而消除冗余的位长占用。这种基于数据特性的数据表示缩减，促成了可与脉动阵列等现有硬件加速器无缝集成的串行化结构化数据编码方案。我们将基于 SPARK 的加速器与若干现有基于编码的加速器进行了评估对比，结果表明提升显著：基于 SPARK 的加速器最高取得 4.65× 加速与 74.7% 的能耗降低，同时保持更优的模型精度。

## 英文关键词

model compression; variable-length encoding; quantized neural network; algorithm-architecture co-design; systolic array

## 中文关键词

模型压缩；变长编码；量化神经网络；算法—架构协同设计；脉动阵列

[返回 Session 10A](index.md) · [HPCA 2024 主页](../index.md)
