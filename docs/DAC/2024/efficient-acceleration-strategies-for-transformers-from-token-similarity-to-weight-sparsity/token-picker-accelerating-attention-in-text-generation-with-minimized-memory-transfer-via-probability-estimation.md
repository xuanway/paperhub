---
title: "Token-Picker: Accelerating Attention in Text Generation with Minimized Memory Transfer via Probability Estimation"
description: "DAC 2024 · Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity · Token-Picker：通过概率估计最小化内存传输以加速文本生成中的注意力"
tags:
  - "DAC2024"
  - "memory-bounded attention"
  - "probability estimation"
  - "low probability token pruning"
---

# Token-Picker: Accelerating Attention in Text Generation with Minimized Memory Transfer via Probability Estimation

**中文标题：** Token-Picker：通过概率估计最小化内存传输以加速文本生成中的注意力

**所属 Session：** [Efficient Acceleration Strategies for Transformers: From Token Similarity to Weight Sparsity](index.md) · [DAC 2024](../index.md)

**作者：** Junyoung Park, Myeonggu Kang, Yunki Han, Yang-Gon Kim, Jaekang Shin, Lee-Sup Kim

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a225；[DOI](https://doi.org/10.1145/3649329.3655953)

## 英文摘要

The attention mechanism in text generation is memory-bounded due to its sequential characteristics. Therefore, off-chip memory accesses should be minimized for faster execution. Although previous methods addressed this by pruning unimportant tokens, they fall short in selectively removing tokens with near-zero attention probabilities in each instance. Our method estimates the probability before the softmax function, effectively removing low probability tokens and achieving an 12.1x pruning ratio without fine-tuning. Additionally, we present a hardware design supporting seamless on-demand off-chip access. Our approach shows 2.6x reduced memory accesses, leading to an average 2.3x speedup and a 2.4x energy efficiency.

## 中文摘要

文本生成中的注意力机制因其顺序特性而受内存带宽限制。因此，应尽量减少片外内存访问以实现更快的执行。尽管先前方法通过剪枝不重要的 token 来应对这一问题，但它们无法在每个实例中选择性地移除注意力概率接近零的 token。我们的方法在 softmax 函数之前估计概率，有效地移除低概率 token，在无需微调的情况下实现了 12.1× 的剪枝比。此外，我们提出了一种支持无缝按需片外访问的硬件设计。我们的方法实现了 2.6× 的内存访问减少，从而带来平均 2.3× 的加速和 2.4× 的能效提升。

## 英文关键词

memory-bounded attention ; probability estimation ; low probability token pruning ; off-chip memory access ; text generation

## 中文关键词

内存受限注意力；概率估计；低概率 token 剪枝；片外内存访问；文本生成

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
