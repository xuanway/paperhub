---
title: "8-bit Transformer Inference and Fine-tuning for Edge Accelerators"
description: "ASPLOS 2024 · Session 3D · 面向边缘加速器的 8 位 Transformer 推理与微调"
tags:
  - "ASPLOS2024"
  - "Transformer"
  - "quantization"
  - "FP8"
---

# 8-bit Transformer Inference and Fine-tuning for Edge Accelerators

**中文标题：** 面向边缘加速器的 8 位 Transformer 推理与微调

**所属 Session：** [Session 3D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jeffrey Yu, Kartik Prabhu, Yonatan Urman, Robert M. Radway, Eric Han, Priyanka Raina

**来源：** ASPLOS 2024 第 3 卷，pp. 5–21；[DOI](https://doi.org/10.1145/3620666.3651368)

## 英文摘要

Transformer models achieve state-of-the-art accuracy on natural language processing (NLP) and vision tasks, but demand significant computation and memory resources, which makes it difficult to perform inference and training (fine-tuning) on edge accelerators. Quantization to lower precision data types is a promising way to reduce computation and memory resources. Prior work has employed 8-bit integer (int8) quantization for Transformer inference, but int8 lacks the precision and range required for training. 8-bit floating-point (FP8) quantization has been used for Transformer training, but prior work only quantizes the inputs to matrix multiplications and leaves the rest of the operations in high precision. This work conducts an in-depth analysis of Transformer inference and fine-tuning at the edge using two 8-bit floating-point data types: FP8 and 8-bit posit (Posit8). Unlike FP8, posit has variable length exponent and fraction fields, leading to higher precision for values around 1, making it well suited for storing Transformer weights and activations. As opposed to prior work, we evaluate the impact of quantizing all operations in both the forward and backward passes, going beyond just matrix multiplications. Specifically, our work makes the following contributions: (1) We perform Transformer inference in FP8 and Posit8, achieving less than 1% accuracy loss compared to BFloat16 through operation fusion, without the need for scaling factors. (2) We perform Transformer fine-tuning in 8 bits by adapting low-rank adaptation (LoRA) to Posit8 and FP8, enabling 8-bit GEMM operations with increased multiply-accumulate efficiency and reduced memory accesses. (3) We design an area- and power-efficient posit softmax, which employs bitwise operations to approximate the exponential and reciprocal functions. The resulting vector unit in the Posit8 accelerator, that performs both softmax computation and other element-wise operations in Transformers, is on average 33% smaller and consumes 35% less power than the vector unit in the FP8 accelerator, while maintaining the same level of accuracy. Our work demonstrates that both Posit8 and FP8 can achieve inference and fine-tuning accuracy comparable to BFloat16, while reducing accelerator’s area by 30% and 34%, and power consumption by 26% and 32%, respectively.

## 中文摘要

Transformer 模型在自然语言处理（NLP）与视觉任务上取得了最先进的精度，但需要大量的计算与内存资源，这使得在边缘加速器上执行推理与训练（微调）变得困难。量化到更低精度的数据类型是减少计算与内存资源的一种有前景的方法。此前的工作已将 8 位整数（int8）量化用于 Transformer 推理，但 int8 缺乏训练所需的精度与范围。8 位浮点（FP8）量化已被用于 Transformer 训练，但此前工作只量化矩阵乘法的输入，而将其余操作保留在高精度。本工作使用两种 8 位浮点数据类型——FP8 与 8 位 posit（Posit8）——对边缘侧的 Transformer 推理与微调进行了深入分析。与 FP8 不同，posit 具有可变长度的指数位与尾数位，使得在 1 附近的值具有更高精度，因而非常适合存储 Transformer 的权重与激活。与此前工作不同，我们评估了在前向与反向传播中对所有操作进行量化的影响，而不只是矩阵乘法。具体而言，我们的工作具有以下贡献：（1）我们在 FP8 与 Posit8 中执行 Transformer 推理，通过操作融合在无需缩放因子的情况下相比 BFloat16 取得不到 1% 的精度损失。（2）我们通过将低秩适配（LoRA）适配到 Posit8 与 FP8 来完成 8 位 Transformer 微调，使 8 位 GEMM 操作具备更高的乘累加效率并减少内存访问。（3）我们设计了一种面积与功耗高效的 posit softmax，它采用按位操作来近似指数与倒数函数。最终，Posit8 加速器中同时执行 softmax 计算与 Transformer 其他逐元素操作的向量单元，比 FP8 加速器中的向量单元平均小 33%、功耗低 35%，同时保持相同水平的精度。我们的工作表明，Posit8 与 FP8 均能取得与 BFloat16 相当的推理与微调精度，同时分别将加速器面积减少 30% 与 34%、功耗降低 26% 与 32%。

## 英文关键词

Transformer ; quantization ; FP8 ; Posit8 ; edge accelerator

## 中文关键词

Transformer；量化；FP8；Posit8；边缘加速器

[返回 Session 3D](index.md) · [ASPLOS 2024 主页](../index.md)