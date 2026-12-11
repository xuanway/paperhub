---
title: "Cambricon-C: Efficient 4-bit Matrix Unit via Primitivization"
description: "MICRO 2024 · Session 4B · Cambricon-C：通过原语化实现高效 4 比特矩阵单元"
tags:
  - "MICRO2024"
  - "AI Accelerator"
  - "Deep Learning"
  - "Model Quantization"
---

# Cambricon-C: Efficient 4-bit Matrix Unit via Primitivization

**中文标题：** Cambricon-C：通过原语化实现高效 4 比特矩阵单元

**所属 Session：** [Session 4B](index.md) · [MICRO 2024](../index.md)

**作者：** Yi Chen, Yongwei Zhao, Yifan Hao, Yuanbo Wen, Yuntao Dai, Xiaqing Li, Yang Liu, Rui Zhang, Mo Zou, Xinkai Song, Xing Hu, Zidong Du, Huaping Chen, Qi Guo, Tianshi Chen

**来源：** MICRO 2024，pp. 538–550；[DOI](https://doi.org/10.1109/MICRO61859.2024.00047)

## 英文摘要

Deep learning trends to use low precision numeral formats to cope with the ever-growing model sizes. For example, the large language model LLaMA2 has been widely deployed in 4-bit precision. With larger models and fewer unique values caused by low precision, an increasing proportion of arithmetic in matrix multiplication is repeating. Although discussed in prior works, such value redundancy has not been fully exploited, and the cost to leverage the value redundancy often offsets any advantages. In this paper, we propose to primitivize the matrix multiplication, that is decomposing it down to the 1-ary successor function (a.k.a. counting) to merge repeating arithmetic. We revisited various techniques to propose Cambricon-C SA, a 4-bit primitive matrix multiplication unit that doubles the energy efficiency over conventional systolic arrays. Experimental results show that Cambricon-C SA can achieve 1.95× energy efficiency improvement compared with MAC-based systolic array.

## 中文摘要

深度学习倾向于采用低精度数值格式，以应对不断增长的模型规模。例如，大语言模型 LLaMA2 已广泛以 4 比特精度部署。随着模型规模增大、低精度导致唯一取值减少，矩阵乘法中重复运算的比例不断上升。尽管此前工作已讨论过这类取值冗余，但尚未被充分挖掘，且利用取值冗余的代价往往抵消其收益。本文提出对矩阵乘法进行“原语化”——即将其分解至一元后继函数（亦即计数），以合并重复运算。我们重新审视多种技术并提出 Cambricon-C SA：一个 4 比特原语矩阵乘法单元，其能效达到传统脉动阵列的两倍。实验结果表明，相比基于 MAC 的脉动阵列，Cambricon-C SA 取得 1.95× 的能效提升。

## 英文关键词

AI accelerator; deep learning; large language model; model quantization

## 中文关键词

AI 加速器；深度学习；大语言模型；模型量化

[返回 Session 4B](index.md) · [MICRO 2024 主页](../index.md)
