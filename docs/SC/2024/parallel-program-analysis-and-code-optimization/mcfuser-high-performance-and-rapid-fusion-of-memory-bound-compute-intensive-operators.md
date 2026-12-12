---
title: "MCFuser: High-performance and Rapid-fusion of Memory-bound Compute-intensive Operators"
description: "SC 2024 · Parallel Program Analysis and Code Optimization · MCFuser：访存受限的计算密集型算子的高性能快速融合"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Heterogeneous Computing"
---

# MCFuser: High-performance and Rapid-fusion of Memory-bound Compute-intensive Operators

**中文标题：** MCFuser：访存受限的计算密集型算子的高性能快速融合

**所属 Session：** [Parallel Program Analysis and Code Optimization](index.md) · [SC 2024](../index.md)

**作者：** Zheng Zhang, Donglin Yang, Xiaobo Zhou, Dazhao Cheng

**来源：** SC 2024，pp. 528–542；[DOI](https://doi.org/10.1109/SC41406.2024.00040)

## 英文摘要

Operator fusion, a key technique to improve data locality and alleviate GPU memory bandwidth pressure, often fails to extend to the fusion of multiple compute-intensive operators due to saturated computation throughput. However, the dynamicity of tensor dimension sizes could potentially lead to these operators becoming memory-bound, necessitating the generation of fused kernels — a task hindered by limited search spaces for fusion strategies, redundant memory access, and prolonged tuning time, leading to sub-optimal performance and inefficient deployment. We introduce MCFuser, a pioneering framework designed to overcome these obstacles by generating high-performance fused kernels for what we define as memory-bound compute-intensive (MBCI) operator chains. Leveraging high-level tiling expressions to delineate a comprehensive search space, coupled with Directed Acyclic Graph (DAG) analysis to eliminate redundant memory accesses, MCFuser streamlines kernel optimization. By implementing guidelines to prune the search space and incorporating an analytical performance model with a heuristic search, MCFuser not only significantly accelerates the tuning process but also demonstrates superior performance. Benchmarked against leading compilers like Ansor on NVIDIA A100 and RTX3080 GPUs, MCFuser achieves up to a 5.9x speedup in kernel performance and outpaces other baselines while reducing tuning time by over 70-fold, showcasing its agility.

## 中文摘要

算子融合是提升数据局部性、缓解 GPU 内存带宽压力的关键技术，但由于计算吞吐已经饱和，它往往难以扩展到多个计算密集型算子的融合。然而，张量维度尺寸的动态变化可能使这些算子变为访存受限，从而需要生成融合内核——而这一任务受限于融合策略搜索空间有限、冗余内存访问以及调优时间过长，导致性能次优与部署效率低下。我们提出 MCFuser，这是一个开创性的框架，通过为我们所定义的访存受限计算密集型（MBCI）算子链生成高性能融合内核来克服上述障碍。MCFuser 利用高层切分（tiling）表达式勾勒出完整的搜索空间，并结合有向无环图（DAG）分析消除冗余内存访问，从而精简内核优化流程。通过实施用于剪枝搜索空间的准则，并融合解析性能模型与启发式搜索，MCFuser 不仅显著加速了调优过程，还展现出优越的性能。在 NVIDIA A100 和 RTX3080 GPU 上与 Ansor 等领先编译器进行基准对比，MCFuser 的内核性能最高可提升 5.9 倍，超越其他基线，同时将调优时间缩短 70 倍以上，彰显了其敏捷性。

## 英文关键词

Operator Fusion, Compute-Intensive, Automatic Exploration, Performance Model, GPU

## 中文关键词

算子融合；计算密集型；自动探索；性能模型；GPU

[返回 Parallel Program Analysis and Code Optimization](index.md) · [SC 2024 主页](../index.md)
