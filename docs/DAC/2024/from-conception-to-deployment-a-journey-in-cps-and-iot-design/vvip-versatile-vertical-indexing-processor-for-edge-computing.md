---
title: "VVIP: Versatile Vertical Indexing Processor for Edge Computing"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · VVIP：面向边缘计算的多功能垂直索引处理器"
tags:
  - "DAC2024"
  - "Indexing instruction"
  - "single-instruction multiple-data"
  - "RISC-V"
---

# VVIP: Versatile Vertical Indexing Processor for Edge Computing

**中文标题：** VVIP：面向边缘计算的多功能垂直索引处理器

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Hyungjoon Bae, Da Won Kim, Wanyeong Jung

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a97；[DOI](https://doi.org/10.1145/3649329.3655676)

## 英文摘要

This paper presents a versatile vertical indexing processor (VVIP) based on a single-instruction multiple-data architecture for edge computing. In VVIP, the vertical source and destination indexing instructions are customized for area-efficient computations. The proposed indexing method reorders data within a processing module by using more registers and data-steering logic in the calculations. In particular, VVIP supports multibit-serial multiplication and sparse data operations by leveraging register files as lookup tables or accumulators. The VVIP, verified on a vector processor, has an area overhead of less than 2.8%. It exhibits an average computation rate that is 10.1 times faster than the 1-bit-serial multiplication in linear algebra benchmarks, and 1.2 times average performance improvement in unstructured sparse point-wise convolution tasks when compared to conventional control sequences.

## 中文摘要

本文提出一种基于单指令多数据（SIMD）架构、面向边缘计算的多功能垂直索引处理器（VVIP）。在 VVIP 中，垂直源索引指令与垂直目的索引指令经过定制，以实现面积高效的计算。所提出的索引方法通过在计算中使用更多寄存器与数据导向逻辑，在处理模块内部对数据重新排序。特别地，VVIP 利用寄存器堆作为查找表或累加器，从而支持多位串行乘法与稀疏数据运算。VVIP 已在向量处理器上完成验证，其面积开销低于 2.8%。在线性代数基准测试中，其平均计算速率比 1 位串行乘法快 10.1 倍；在非结构化稀疏逐点卷积任务中，与传统控制序列相比平均性能提升 1.2 倍。

## 英文关键词

Indexing instruction ; single-instruction multiple-data ; RISC-V ; edge computing ; multibit-serial multiplication

## 中文关键词

索引指令；单指令多数据（SIMD）；RISC-V；边缘计算；多位串行乘法

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
