---
title: "DynaPipe: Optimizing Multi-task Training through Dynamic Pipelines"
description: "EuroSys 2024 · Session F · DynaPipe：通过动态流水线优化多任务训练"
tags:
  - "EuroSys2024"
  - "distributed systems"
  - "multi-task learning"
  - "pipeline"
---

# DynaPipe: Optimizing Multi-task Training through Dynamic Pipelines

**中文标题：** DynaPipe：通过动态流水线优化多任务训练

**所属 Session：** [Session F](index.md) · [EuroSys 2024](../index.md)

**作者：** Chenyu Jiang（The University of Hong Kong）；Zhen Jia（Amazon Web Services）；Shuai Zheng（Boson AI）；Yida Wang（Amazon Web Services）；Chuan Wu（The University of Hong Kong）

**来源：** EuroSys 2024，pp. 542–559；[DOI](https://doi.org/10.1145/3627703.3629585)

## 英文摘要

Multi-task model training has been adopted to enable a single deep neural network model (often a large language model) to handle multiple tasks (e.g., question answering and text summarization). Multi-task training commonly receives input sequences of highly different lengths due to the diverse contexts of different tasks. Padding (to the same sequence length) or packing (short examples into long sequences of the same length) is usually adopted to prepare input samples for model training, which is nonetheless not space or computation efficient. This paper proposes a dynamic micro-batching approach to tackle sequence length variation and enable efficient multi-task model training. We advocate pipeline parallel training of the large model with variable-length micro-batches, each of which potentially comprises a different number of samples. We optimize micro-batch construction using a dynamic programming-based approach, and handle micro-batch execution time variation through dynamic pipeline and communication scheduling, enabling highly efficient pipeline training. Extensive evaluation on the FLANv2 dataset demonstrates up to 4.39x higher training throughput when training T5, and 3.25x when training GPT, as compared with packing-based baselines. DynaPipe's source code is publicly available at https://github.com/awslabs/optimizing-multitask-training-through-dynamic-pipelines.

## 中文摘要

多任务模型训练已被用于使单个深度神经网络模型（通常是大型语言模型）能够处理多个任务（例如问答与文本摘要）。由于不同任务的上下文各不相同，多任务训练通常会收到长度差异极大的输入序列。填充（padding，即填充到相同的序列长度）或打包（packing，即把短样例拼进长度相同的长序列）通常被用来为模型训练准备输入样本，但它们在空间或计算上都不高效。本文提出一种动态微批（micro-batching）方法，以应对序列长度变化并实现高效的多任务模型训练。我们主张对大型模型采用变长微批的流水线并行训练，其中每个微批可能包含数量不同的样本。我们使用基于动态规划的方法来优化微批的构造，并通过动态的流水线与通信调度来处理微批执行时间的变化，从而实现高效的流水线训练。在 FLANv2 数据集上的大量评估表明，与基于打包的基线相比，训练 T5 时的训练吞吐量最高提升 4.39×，训练 GPT 时最高提升 3.25×。DynaPipe 的源代码已公开在 https://github.com/awslabs/optimizingmultitask-training-through-dynamic-pipelines 上。

## 英文关键词

distributed systems; multi-task learning; pipeline; parallelism

## 中文关键词

分布式系统；多任务学习；流水线；并行

## 代码与研究制品

- 代码仓库：[https://github.com/awslabs/optimizingmultitask-training-through-dynamic-pipelines](https://github.com/awslabs/optimizingmultitask-training-through-dynamic-pipelines)

以上入口来自论文正文或 Artifact 附录。

[返回 Session F](index.md) · [EuroSys 2024 主页](../index.md)
