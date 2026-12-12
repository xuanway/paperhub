---
title: "FastQuery: Communication-efficient Embedding Table Query for Private LLMs inference"
description: "DAC 2024 · Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks · FastQuery：面向隐私保护 LLM 推理的通信高效嵌入表查询"
tags:
  - "DAC2024"
  - "Large language models"
  - "Private inference"
  - "Homomorphic encryption"
---

# FastQuery: Communication-efficient Embedding Table Query for Private LLMs inference

**中文标题：** FastQuery：面向隐私保护 LLM 推理的通信高效嵌入表查询

**所属 Session：** [Glitz, Glam, and Binary Jam: A Symphony of New Security Trends for Deep Neural Networks](index.md) · [DAC 2024](../index.md)

**作者：** Chenqi Lin, Tianshi Xu, Zebin Yang, Meng Li, Runsheng Wang, Ru Huang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a146；[DOI](https://doi.org/10.1145/3649329.3657374)

## 英文摘要

With the fast evolution of large language models (LLMs), privacy concerns with user queries arise as they may contain sensitive information. Private inference based on homomorphic encryption (HE) has been proposed to protect user query privacy. However, private embedding table query has to be formulated as a HE-based matrix-vector multiplication problem and suffers from enormous computation and communication overhead. We observe the overhead mainly comes from the neglect of 1) the one-hot nature of user queries and 2) the robustness of the embedding table to low bit-width quantization noise. Hence, in this paper, we propose a private embedding table query optimization framework, dubbed FastQuery. FastQuery features a communication-aware embedding table quantization algorithm and a one-hot-aware dense packing algorithm to simultaneously reduce both the computation and communication costs. Compared to prior-art HE-based frameworks, e.g., Cheetah, Iron, and Bumblebee, FastQuery achieves more than 4.3×, 2.7×, 1.3× latency reduction, respectively and more than 75.7×, 60.2×, 20.2× communication reduction, respectively, on both LLAMA-7B and LLAMA-30B.

## 中文摘要

随着大语言模型（LLM）的快速演进，用户查询的隐私顾虑随之产生，因为它们可能包含敏感信息。基于全同态加密（HE）的隐私推理已被提出以保护用户查询隐私。然而，隐私嵌入表查询不得不表述为一个基于 HE 的矩阵-向量乘法问题，并受制于巨大的计算与通信开销。我们观察到，该开销主要源于忽视了两点：1）用户查询的独热（one-hot）特性；2）嵌入表对低位宽量化噪声的鲁棒性。因此，本文提出一种隐私嵌入表查询优化框架，名为 FastQuery。FastQuery 具备一种通信感知的嵌入表量化算法与一种独热感知的稠密打包算法，以同时降低计算与通信成本。与先前的 HE 框架（如 Cheetah、Iron 和 Bumblebee）相比，FastQuery 在 LLAMA-7B 与 LLAMA-30B 上分别实现了超过 4.3×、2.7×、1.3× 的延迟降低，以及超过 75.7×、60.2×、20.2× 的通信量降低。

## 英文关键词

Large language models ; Private inference ; Homomorphic encryption ; Embedding table query ; Communication reduction

## 中文关键词

大语言模型（LLM）；隐私推理；全同态加密（HE）；嵌入表查询；通信量降低

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
