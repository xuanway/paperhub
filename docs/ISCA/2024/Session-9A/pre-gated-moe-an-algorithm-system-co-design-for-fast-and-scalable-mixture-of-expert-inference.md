---
title: "Pre-gated MoE: An Algorithm-System Co-Design for Fast and Scalable Mixture-of-Expert Inference"
description: "ISCA 2024 · Session 9A · Pre-gated MoE：面向快速可扩展混合专家推理的算法-系统协同设计"
tags:
  - "ISCA2024"
  - "Mixture-of-expert"
  - "inference system"
  - "machine learning"
---

# Pre-gated MoE: An Algorithm-System Co-Design for Fast and Scalable Mixture-of-Expert Inference

**中文标题：** Pre-gated MoE：面向快速可扩展混合专家推理的算法-系统协同设计

**所属 Session：** [Session 9A](index.md) · [ISCA 2024](../index.md)

**作者：** Ranggi Hwang, Jianyu Wei, Shijie Cao, Changho Hwang, Xiaohu Tang, Ting Cao, Mao Yang

**来源：** ISCA 2024，pp. 1018–1031；[DOI](https://doi.org/10.1109/ISCA59077.2024.00078)

## 英文摘要

Large language models (LLMs) based on transformers have made significant strides in recent years, the success of which is driven by scaling up their model size. Despite their high algorithmic performance, the computational and memory requirements of LLMs present unprecedented challenges. To tackle the high compute requirements of LLMs, the Mixture-of-Experts (MoE) architecture was introduced which is able to scale its model size without proportionally scaling up its computational requirements. Unfortunately, MoE's high memory demands and dynamic activation of sparse experts restrict its applicability to real-world problems. Previous solutions that offload MoE's memory-hungry expert parameters to CPU memory fall short because the latency to migrate activated experts from CPU to GPU incurs high performance overhead. Our proposed Pre-gated MoE system effectively tackles the compute and memory challenges of conventional MoE architectures using our algorithm-system co-design. Pre-gated MoE employs our novel pre-gating function which alleviates the dynamic nature of sparse expert activation, allowing our proposed system to address the large memory footprint of MoEs while also achieving high performance. We demonstrate that Pre-gated MoE is able to improve performance, reduce GPU memory consumption, while also maintaining the same level of model quality. These features allow our Pre-gated MoE system to cost-effectively deploy large-scale LLMs using just a single GPU with high performance.

## 中文摘要

基于 Transformer 的大语言模型（LLM）近年来取得了长足的进展，其成功得益于模型规模的不断扩大。尽管 LLM 具有很高的算法性能，但其计算需求与内存需求带来了前所未有的挑战。为应对 LLM 高昂的计算需求，研究者引入了混合专家（Mixture-of-Experts, MoE）架构，它能够在扩大模型规模的同时不按比例地增加计算需求。遗憾的是，MoE 高昂的内存需求以及稀疏专家的动态激活限制了其在现实问题中的适用性。此前那些把 MoE 中对内存需求极高的专家参数卸载到 CPU 内存的方案存在不足，因为把被激活的专家从 CPU 迁移到 GPU 的延迟会带来高昂的性能开销。我们提出的 Pre-gated MoE 系统利用算法-系统协同设计（algorithm-system co-design），有效应对了传统 MoE 架构的计算与内存挑战。Pre-gated MoE 采用了我们新颖的预门控（pre-gating）函数，该函数缓解了稀疏专家激活的动态性，使我们提出的系统能够在解决 MoE 大内存占用的同时实现高性能。我们证明，Pre-gated MoE 能够提升性能、降低 GPU 显存消耗，同时保持相同的模型质量水平。这些特性使我们的 Pre-gated MoE 系统只需一块 GPU 就能以高性价比的方式高性能地部署大规模 LLM。

## 英文关键词

Mixture-of-expert; inference system; machine learning; large language model; memory offloading

## 中文关键词

混合专家；推理系统；机器学习；大语言模型；内存卸载

[返回 Session 9A](index.md) · [ISCA 2024 主页](../index.md)
