---
title: "Partially-Structured Transformer Pruning with Patch-Limited XOR-Gate Compression for Stall-Free Sparse-Model Access"
description: "DAC 2024 · It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression! · 面向无停顿稀疏模型访问的补丁数受限 XOR 门压缩部分结构化 Transformer 剪枝"
tags:
  - "DAC2024"
  - "Deep learning"
  - "Model compression"
  - "Memory interface"
---

# Partially-Structured Transformer Pruning with Patch-Limited XOR-Gate Compression for Stall-Free Sparse-Model Access

**中文标题：** 面向无停顿稀疏模型访问的补丁数受限 XOR 门压缩部分结构化 Transformer 剪枝

**所属 Session：** [It's Not 8b Retro-Gaming, It's State-Of-The-Art Architectures Using Quantization, Sparsity, and Compression!](index.md) · [DAC 2024](../index.md)

**作者：** Younghoon Byun, Youngjoo Lee

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a123；[DOI](https://doi.org/10.1145/3649329.3655677)

## 英文摘要

The pruning-based model compression is regarded as an essential technique to deploy the recent large-size transformer models in practical services; however, accessing sparse transformer models cannot reach the ideal speed at all due to the frequent memory stalls for the irregular memory-accessing patterns. Based on the recent XOR-gate compression relaxing the amount of irregular accesses, this work presents a novel partially-structured transformer pruning method dedicated to the interface-friendly compression format. The stall-free memory access is firstly derived by limiting the number of patches per weight, introducing a new trade-off between model quality and effective memory bandwidth. Then, the partially-structured pruning patterns are deployed to provide better accuracy-bandwidth trade-off by significantly reducing the number of correction patches. Adjusting the patch distribution per weight in an aggressive way, the number of limited patches can be even smaller than that of weight bits, further increasing the effective bandwidth for achieving the similar model accuracy. We demonstrate the proposed stall-free XOR-gate compression schemes at pruned DeiT/BERT models on ImageNet/SQuAD datasets, presenting the highest effective bandwidth for accessing sparse transformers compared to the existing stall-based solutions.

## 中文摘要

基于剪枝的模型压缩被认为是将近期大尺寸 Transformer 模型部署到实际服务中的一项关键技术；然而，由于不规则内存访问模式导致频繁的内存停顿，访问稀疏 Transformer 模型根本无法达到理想速度。基于近期缓解不规则访问量的 XOR 门压缩，本工作提出一种专为接口友好压缩格式设计的新型部分结构化 Transformer 剪枝方法。首先通过限制每个权重的补丁（patch）数量推导出无停顿内存访问，这引入了模型质量与有效内存带宽之间的新权衡。随后，部署部分结构化剪枝模式，通过显著减少校正补丁的数量，提供更好的精度—带宽权衡。以更激进的方式调整每个权重的补丁分布，可使受限补丁数量甚至少于权重的比特数，从而进一步提升有效带宽，以达到相近的模型精度。我们在 ImageNet/SQuAD 数据集上对剪枝后的 DeiT/BERT 模型展示了所提出的无停顿 XOR 门压缩方案，与现有的基于停顿的解决方案相比，其访问稀疏 Transformer 时具有最高的有效带宽。

## 英文关键词

Deep learning ; Model compression ; Memory interface ; XOR-gate compression ; Transformer pruning

## 中文关键词

深度学习；模型压缩；内存接口；XOR 门压缩；Transformer 剪枝

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
