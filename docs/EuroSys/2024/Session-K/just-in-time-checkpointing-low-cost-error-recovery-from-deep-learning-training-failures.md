---
title: "Just-In-Time Checkpointing: Low Cost Error Recovery from Deep Learning Training Failures"
description: "EuroSys 2024 · Session K · 即时检查点：从深度学习训练故障中低成本地恢复"
tags:
  - "EuroSys2024"
  - "Large Scale DNN Training Reliability"
  - "Systems for Machine Learning"
  - "Reliable Distributed Systems"
---

# Just-In-Time Checkpointing: Low Cost Error Recovery from Deep Learning Training Failures

**中文标题：** 即时检查点：从深度学习训练故障中低成本地恢复

**所属 Session：** [Session K](index.md) · [EuroSys 2024](../index.md)

**作者：** Tanmaey Gupta, Sanjeev Krishnan, Rituraj Kumar, Abhishek Vijeev, Bhargav Gulavani, Nipun Kwatra, Ramachandran Ramjee, Muthian Sivathanu（Microsoft Research India）

**来源：** EuroSys 2024，pp. 1110–1125；[DOI](https://doi.org/10.1145/3627703.3650085)

## 英文摘要

Deep Learning training jobs process large amounts of training data using many GPU devices, often running for weeks or months. When hardware or software failures happen, these jobs need to restart, losing the memory state for the Deep Neural Network (DNN) model trained so far, unless checkpointing mechanisms are used to save training state periodically. However, for large models, periodic checkpointing incurs significant steady state overhead, and during recovery, a large number of GPUs need to redowork since the last checkpoint. This is especially problematic when failures are frequent for large DNN (such as Large Language Model) training jobs using many GPUs. In this paper, we present a novel approach of just-in-time checkpointing when failures happen, which enables recovery from failures with just a single minibatch iteration of work replayed by all GPUs. This reduces the cost of error recovery from several minutes to a few seconds per GPU, with nearly zero steady state overhead. This also avoids the guesswork of choosing a checkpointing frequency since failure rates usually have high variance. We discuss how just-in-time checkpointing can be enabled in training code, as well as design of key mechanisms for transparent just-in-time checkpointing without user code change. We analyze the wasted GPUwork of just-in-time checkpointing and show that it is less than periodic checkpointing for large numbers of GPUs. We present results from our implementation in modern AI cluster infrastructure.

## 中文摘要

深度学习训练作业使用大量 GPU 设备处理海量的训练数据，往往持续运行数周乃至数月。当硬件或软件故障发生时，这些作业需要重启，并丢失迄今已训练的深度神经网络（DNN）模型的内存状态，除非使用检查点机制定期保存训练状态。然而，对于大型模型，周期性检查点会带来可观的稳态开销，而且在恢复期间，大量 GPU 需要重做自上一次检查点以来的工作。当使用大量 GPU 训练大型 DNN（例如大语言模型）作业且故障频繁发生时，这一问题尤为严重。在本文中，我们提出一种在故障发生时进行即时检查点的新方法，它使所有 GPU 只需重放一个小批量（minibatch）迭代的工作，就能从故障中恢复。这把错误恢复成本从每个 GPU 数分钟降低到几秒钟，而稳态开销几乎为零。这也避免了因故障率通常具有很大方差而在选择检查点频率时所需要做的猜测。我们讨论了如何在训练代码中启用即时检查点，以及在不修改用户代码的情况下实现透明的即时检查点所需的关键机制设计。我们分析了即时检查点所浪费的 GPU 工作量，并表明在 GPU 数量很多时，它的开销低于周期性检查点。我们给出了在现代 AI 集群基础设施中实现后得到的结果。

## 英文关键词

Large Scale DNN Training Reliability; Systems for Machine Learning; Reliable Distributed Systems

## 中文关键词

大规模 DNN 训练可靠性；面向机器学习的系统；可靠的分布式系统

[返回 Session K](index.md) · [EuroSys 2024 主页](../index.md)
