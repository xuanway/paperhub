---
title: "Atalanta: A Bit is Worth a “Thousand” Tensor Values"
description: "ASPLOS 2024 · Session 3D · Atalanta：一个比特抵得上「千」个张量值"
tags:
  - "ASPLOS2024"
  - "lossless compression"
  - "tensor compression"
  - "quantization"
---

# Atalanta: A Bit is Worth a “Thousand” Tensor Values

**中文标题：** Atalanta：一个比特抵得上「千」个张量值

**所属 Session：** [Session 3D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Alberto Delmas Lascorz, Mostafa Mahmoud, Ali Hadi Zadeh, Milos Nikolic, Kareem Ibrahim, Christina Giannoula, Ameer Abdelhadi, Andreas Moshovos

**来源：** ASPLOS 2024 第 2 卷，pp. 85–102；[DOI](https://doi.org/10.1145/3620665.3640356)

## 英文摘要

Atalanta is a lossless, hardware/software co-designed compression technique for the tensors of fixed-point quantized deep neural networks. Atalanta increases effective memory capacity, reduces off-die traffic, and/or helps to achieve the desired performance/energy targets while using smaller offdie memories during inference. Atalanta is architected to deliver nearly identical coding efficiency compared to Arithmetic Coding while avoiding its complexity, overhead, and bandwidth limitations. Indicatively, the Atalanta decoder and encoder units each use less than 50B of internal storage. In hardware, Atalanta is implemented as an assist over any machine learning accelerator transparently compressing/decompressing tensors just before the off-die memory controller. This work shows the performance and energy efficiency of Atalanta when implemented in a 65nm technology node. Atalanta reduces data footprint of weights and activations to 60% and 48% respectively on average over a wide set of 8-bit quantized models and complements a wide range of quantization methods. Integrated with a Tensorcore-based accelerator, Atalanta boosts the speedup and energy efficiency to 1.44× and 1.37×, respectively. Atalanta is effective at compressing the stashed activations during training for fixed-point inference.

## 中文摘要

Atalanta 是一种无损的、软硬件协同设计的压缩技术，用于定点量化深度神经网络的张量。Atalanta 提升有效内存容量、减少裸片外流量，以及/或者帮助在用更小片外内存进行推理时达到期望的性能/能耗目标。Atalanta 在架构上被设计为提供与算术编码几乎相同的编码效率，同时避免其复杂性、开销与带宽限制。作为示例说明，Atalanta 的解码器与编码器单元各自使用不到 50B 的内部存储。在硬件上，Atalanta 作为任意机器学习加速器之上的一种辅助模块实现，在片外内存控制器之前透明地对张量进行压缩/解压缩。本工作展示了 Atalanta 在 65nm 工艺节点上实现时的性能与能效。在广泛的 8 位量化模型集合上，Atalanta 平均将权重与激活的数据占用分别降至 60% 与 48%，并且与多种量化方法互补。与基于 Tensorcore 的加速器集成后，Atalanta 将加速比与能效分别提升到 1.44× 与 1.37×。Atalanta 在为定点推理训练过程中压缩堆积的激活值时同样有效。

## 英文关键词

lossless compression ; tensor compression ; quantization ; off-die memory ; accelerator

## 中文关键词

无损压缩；张量压缩；量化；片外内存；加速器

[返回 Session 3D](index.md) · [ASPLOS 2024 主页](../index.md)