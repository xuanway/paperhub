---
title: "A Real-time Execution System of Multimodal Transformer through PIM-GPU Collaboration"
description: "DAC 2024 · Getting Real in Real-Time · PIM-GPU 协同的多模态 Transformer 实时执行系统"
tags:
  - "DAC2024"
  - "Multimodal transformer"
  - "processing-in-memory (PIM)"
  - "real-time"
---

# A Real-time Execution System of Multimodal Transformer through PIM-GPU Collaboration

**中文标题：** PIM-GPU 协同的多模态 Transformer 实时执行系统

**所属 Session：** [Getting Real in Real-Time](index.md) · [DAC 2024](../index.md)

**作者：** Shengyi Ji, Chubo Liu, Yan Ding, Qing Liao, Zhuo Tang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a297；[DOI](https://doi.org/10.1145/3649329.3657336)

## 英文摘要

Multimodal transformer excels in various applications, but faces great challenges such as high memory consumption and limited data reuse that hinder real-time performance. To address these issues, we propose a processing-in-memory (PIM)-GPU collaboration oriented compiler to accelerate the multimodal transformers. The PIM-GPU collaboration adapts well to multimodal transformers and significantly accelerates model inference. In addition, we introduce a tailored PIM allocation algorithm for variable-length inputs to further improve computation efficiency. Experimental results show that our scheme can achieve an average 15x end-to-end speedup.

## 中文摘要

多模态 Transformer 在各类应用中表现出色，但面临高内存消耗与数据复用受限等重大挑战，阻碍了实时性能的实现。为解决这些问题，我们提出一种面向存内计算（PIM）-GPU 协同的编译器，以加速多模态 Transformer。PIM-GPU 协同能很好地适配多模态 Transformer，并显著加速模型推理。此外，我们引入一种针对变长输入的定制化 PIM 分配算法，以进一步提升计算效率。实验结果表明，我们的方案可实现平均 15x 的端到端加速。

## 英文关键词

Multimodal transformer ; processing-in-memory (PIM) ; real-time ; PIM allocation algorithm ; end-to-end speedup

## 中文关键词

多模态 Transformer；存内计算（PIM）；实时；PIM 分配算法；端到端加速比

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
