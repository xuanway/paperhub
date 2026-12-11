---
title: "TCP: A Tensor Contraction Processor for AI Workloads Industrial Product*"
description: "ISCA 2024 · Session 7 · TCP：面向 AI 工作负载的张量收缩处理器（工业产品）"
tags:
  - "ISCA2024"
  - "AI Accelerator"
  - "Tensor Contraction"
  - "Industrial Product"
---

# TCP: A Tensor Contraction Processor for AI Workloads Industrial Product*

**中文标题：** TCP：面向 AI 工作负载的张量收缩处理器（工业产品）

**所属 Session：** [Session 7](index.md) · [ISCA 2024](../index.md)

**作者：** Hanjoon Kim, Younggeun Choi, Junyoung Park, Byeongwook Bae, Hyunmin Jeong, Sang Min Lee, Jeseung Yeon, Minho Kim, Changjae Park, Boncheol Gu, Changman Lee, Jaeick Bae, SungGyeong Bae, Yojung Cha, Wooyoung Choe, Jonguk Choi, Juho Ha, Hyuck Han, Namoh Hwang, Seokha Hwang, Kiseok Jang, Haechan Je, Hojin Jeon, Jaewoo Jeon, Hyunjun Jeong, Yeonsu Jung, Dongok Kang, Hyewon Kim, Minjae Kim, Muhwan Kim, Sewon Kim, Suhyung Kim, Won Kim, Yong Kim, Youngsik Kim, Younki Ku, Jeong Ki Lee, Juyun Lee, Kyungjae Lee, Seokho Lee, Minwoo Noh, Hyuntaek Oh, Gyunghee Park, Sanguk Park, Jimin Seo, Jungyoung Seong, June Paik, Nuno P. Lopes, Sungjoo Yoo

**来源：** ISCA 2024，pp. 890–902；[DOI](https://doi.org/10.1109/ISCA59077.2024.00069)

## 英文摘要

We introduce a novel tensor contraction processor (TCP) architecture that offers a paradigm shift from traditional architectures that rely on fixed-size matrix multiplications. TCP aims at exploiting the rich parallelism and data locality inherent in tensor contractions, thereby enhancing both efficiency and performance of AI workloads. TCP is composed of coarse-grained processing elements (PEs) to simplify software development. In order to efficiently process operations with diverse tensor shapes, the PEs are designed to be flexible enough to be utilized as a large-scale single unit or a set of small independent compute units. We aim at maximizing data reuse on both levels of inter and intra compute units. To do that, we propose a circuit switch-based fetch network to flexibly connect compute units to enable inter-compute unit data reuse. We also exploit input broadcast to multiple contraction engines and input buffer based reuse to further exploit reuse behavior in tensor contraction. Our compiler explores the design space of tensor contractions considering tensor shapes and the order of their associated loop operations as well as the underlying accelerator architecture. A TCP chip was designed and fabricated in 5nm technology as the second-generation product of Furiosa AI, offering 256/512/1024 TOPS (BF16/FP8 or INT8/INT4) with 256 MB SRAM and 1.5 TB/s 48 GB HBM3 under 150 W TDP. Commercialization will start in August 2024. We performed an extensive case study of running the LLaMA- 2 7B model and evaluated its performance and power efficiency on various configurations of sequence length and batch size. For this model, TCP is 2.7× and 4.1× better than H100 and L40s, respectively, in terms of performance per watt.

## 中文摘要

我们提出一种新颖的张量收缩处理器（tensor contraction processor，TCP）架构，它相对依赖固定尺寸矩阵乘法的传统架构实现了范式转变。TCP 旨在利用张量收缩中固有的丰富并行性与数据局部性，从而同时提升 AI 工作负载的效率与性能。TCP 由粗粒度处理单元（processing element，PE）构成，以简化软件开发。为了高效处理具有多样张量形状的运算，PE 被设计得足够灵活，既可作为大规模单一单元使用，也可作为一组小型独立计算单元使用。我们的目标是最大化计算单元之间（inter）与计算单元内部（intra）两个层面的数据重用。为此，我们提出一种基于电路交换（circuit switch）的取数网络，以灵活地连接各计算单元，从而实现计算单元之间的数据重用。我们还利用向多个收缩引擎的输入广播，以及基于输入缓冲区的重用，进一步挖掘张量收缩中的重用行为。我们的编译器综合考虑张量形状、与之相关的循环运算的顺序以及底层加速器架构，对张量收缩的设计空间进行探索。我们设计并采用 5nm 工艺制造了一款 TCP 芯片，作为 Furiosa AI 的第二代产品，在 150 W TDP 下提供 256/512/1024 TOPS（BF16/FP8 或 INT8/INT4）的算力，并配备 256 MB SRAM 与 1.5 TB/s 的 48 GB HBM3。该产品的商业化将于 2024 年 8 月开始。我们针对 LLaMA-2 7B 模型的运行开展了广泛的案例研究，并在多种序列长度与批大小配置下评估了其性能与功耗效率。对于该模型，TCP 在每瓦性能方面分别比 H100 和 L40s 好 2.7× 和 4.1×。

## 英文关键词

（原文未给出关键词）

## 中文关键词

张量收缩；AI 加速器架构；数据重用；电路交换取数网络；性能功耗比

[返回 Session 7](index.md) · [ISCA 2024 主页](../index.md)
