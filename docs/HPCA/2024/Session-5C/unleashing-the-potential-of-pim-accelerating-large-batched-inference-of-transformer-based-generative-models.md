---
title: "Unleashing the Potential of PIM: Accelerating Large Batched Inference of Transformer-Based Generative Models"
description: "HPCA 2024 · Best of CAL"
tags:
  - "HPCA2024"
  - "Best of CAL"
---

# Unleashing the Potential of PIM: Accelerating Large Batched Inference of Transformer-Based Generative Models

**作者：** Jaewan Choi, Jaehyun Park, Kwanhee Kyung, Jung Ho Ahn（Seoul National University）；Nam Sung Kim（University of Illinois at Urbana-Champaign）

**会议：** HPCA 2024，pp. 614；[DOI](https://doi.org/10.1109/HPCA57654.2024.00052) · 原文发表于 IEEE Computer Architecture Letters, Vol. 22, No. 2, July–December 2023（DOI: 10.1109/LCA.2023.3305386），在 HPCA 2024 上口头报告

---

## 中文标题

释放 PIM 的潜力：加速基于 Transformer 的生成模型的大批量推理

## 英文摘要

Transformer-based generative models, such as GPT, summarize an input sequence by generating key/value (KV) matrices through attention and generate the corresponding output sequence by utilizing these matrices once per token of the sequence. Both input and output sequences tend to get longer, which improves the understanding of contexts and conversation quality. These models are also typically batched for inference to improve the serving throughput. All these trends enable the models' weights to be reused effectively, increasing the relative importance of sequence generation, especially in processing KV matrices through attention. We identify that the conventional computing platforms (e.g., GPUs) are not efficient at handling this attention part for inference because each request generates different KV matrices, it has a low operation per byte ratio regardless of the batch size, and the aggregate size of the KV matrices can even surpass that of the entire model weights. This motivates us to propose AttAcc, which exploits the fact that the KV matrices are written once during summarization but used many times (proportional to the output sequence length), each multiplied by the embedding vector corresponding to an output token. The volume of data entering/leaving AttAcc could be more than orders of magnitude smaller than what should be read internally for attention. We design AttAcc with multiple processing-in-memory devices, each multiplying the embedding vector with the portion of the KV matrices within the devices, saving external (inter-device) bandwidth and energy consumption.

## 中文摘要

基于 Transformer 的生成模型（如 GPT）通过注意力生成键值（KV）矩阵来归纳输入序列，并按序列中每个 token 使用一次这些矩阵来生成相应的输出序列。输入与输出序列都趋于变长，这提升了上下文理解与对话质量。这类模型在推理时通常还会做批处理以提升服务吞吐。上述趋势都使模型权重得以有效复用，从而提升了序列生成的相对重要性——尤其是在通过注意力处理 KV 矩阵时。我们指出，传统计算平台（如 GPU）在处理推理中的这一注意力环节时效率不高：每个请求生成的 KV 矩阵各不相同；无论批大小如何，其每字节运算比都很低；而 KV 矩阵的总体积甚至可能超过整个模型权重。这促使我们提出 AttAcc：它利用了一个事实——KV 矩阵在归纳阶段只写入一次，却要被使用多次（次数与输出序列长度成正比），且每次都与对应输出 token 的嵌入向量相乘。进出 AttAcc 的数据量，可能比注意力内部所需读取的数据量小数个数量级。我们以多个存内处理器件设计 AttAcc，每个器件将嵌入向量与器件内那部分 KV 矩阵相乘，从而节省外部（器件间）带宽与能耗。

## 英文关键词

processing-in-memory; Transformer; KV matrices; attention; batched inference

## 中文关键词

存内处理；Transformer；KV 矩阵；注意力；批量推理

[返回 Session 5C](index.md) · [HPCA 2024 主页](../index.md)
