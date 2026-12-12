---
title: "Aceso: Efficient Parallel DNN Training through Iterative Bottleneck Alleviation"
description: "EuroSys 2024 · Session C · Aceso：通过迭代式瓶颈缓解实现高效的并行 DNN 训练"
tags:
  - "EuroSys2024"
  - "deep learning"
  - "distributed system"
  - "automatic parallelization"
---

# Aceso: Efficient Parallel DNN Training through Iterative Bottleneck Alleviation

**中文标题：** Aceso：通过迭代式瓶颈缓解实现高效的并行 DNN 训练

**所属 Session：** [Session C](index.md) · [EuroSys 2024](../index.md)

**作者：** Guodong Liu（Institute of Computing Technology, CAS）；Youshan Miao（Microsoft Research）；Zhiqi Lin（University of Science and Technology of China）；Xiaoxiang Shi（Shanghai Jiao Tong University）；Saeed Maleki, Fan Yang（Microsoft Research）；Yungang Bao, Sa Wang（Institute of Computing Technology, CAS）

**来源：** EuroSys 2024，pp. 163–181；[DOI](https://doi.org/10.1145/3627703.3629554)

## 英文摘要

Many parallel mechanisms, including data parallelism, tensor parallelism, and pipeline parallelism, have been proposed and combined together to support training increasingly large deep neural networks (DNN) on massive GPU devices. Given a DNN model and GPU cluster, finding the optimal configuration by combining these parallelism mechanisms is an NP-hard problem. Widely adopted mathematical programming approaches have been proposed to search in a configuration subspace, but they are still too costly when scaling to large models over numerous devices. Aceso is a scalable parallel-mechanism auto-configuring system that operates iteratively. For a given parallel configuration, Aceso identifies a performance bottleneck and then, by summarizing all possible configuration adjustments with their resource consumption changes, infers their performance impacts to the bottleneck and selects one that mitigates the bottleneck. This process repeats for many iterations until a desired final configuration is found. Unlike mathematical programming approaches that examine the configurations subspace to find the optimal solution, Aceso searches in the configuration space in a stochastic approach by repeatedly identifying and alleviating bottlenecks. Aceso significantly reduces configuration searching cost by taking the approach of resolving one bottleneck at a time. This allows Aceso to find configurations that would be usually missed in subspace search approaches. We implemented and tested Aceso on representative DNN models. Evaluations show that it can scale to 1K-layer models. Compared to state-of-the-art systems, Aceso achieves up to 1.33× throughput improvement with less than 5% of the searching cost.

## 中文摘要

数据并行、张量并行、流水线并行等多种并行机制已被提出并组合使用，以在大量 GPU 设备上支撑规模不断增大的深度神经网络（DNN）训练。给定一个 DNN 模型与一个 GPU 集群，通过组合这些并行机制来寻找最优配置是一个 NP 难问题。被广泛采用的数学规划方法在配置子空间中搜索，但当扩展到众多设备上的大模型时仍然代价过高。Aceso 是一个可扩展、以迭代方式运作的并行机制自动配置系统。对于给定的并行配置，Aceso 先识别性能瓶颈，再汇总所有可能的配置调整及其资源消耗变化，推断它们对瓶颈的影响，并选择其中能缓解瓶颈的一项。该过程重复多次，直至找到理想的最终配置。与在配置子空间中寻找最优解的数学规划方法不同，Aceso 以随机方式在配置空间中搜索，反复识别并缓解瓶颈。由于采取一次只解决一个瓶颈的策略，Aceso 显著降低了配置搜索开销，这也使它能够找到子空间搜索方法通常错过的配置。作者在代表性 DNN 模型上实现并测试了 Aceso，评估表明它可扩展到 1000 层模型；与最先进系统相比，Aceso 在仅用不到 5% 搜索开销的情况下取得最高 1.33× 的吞吐提升。

## 英文关键词

deep learning; distributed system; automatic parallelization

## 中文关键词

深度学习；分布式系统；自动并行化

[返回 Session C](index.md) · [EuroSys 2024 主页](../index.md)
