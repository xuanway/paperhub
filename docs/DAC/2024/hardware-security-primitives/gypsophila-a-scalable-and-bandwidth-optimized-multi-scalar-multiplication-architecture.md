---
title: "Gypsophila: A Scalable and Bandwidth-Optimized Multi-Scalar Multiplication Architecture"
description: "DAC 2024 · Hardware Security Primitives · Gypsophila：一种可扩展且带宽优化的多标量乘法架构"
tags:
  - "DAC2024"
  - "Multi-Scalar Multiplication"
  - "Zero-knowledge proofs"
  - "Hardware Acceleration"
---

# Gypsophila: A Scalable and Bandwidth-Optimized Multi-Scalar Multiplication Architecture

**中文标题：** Gypsophila：一种可扩展且带宽优化的多标量乘法架构

**所属 Session：** [Hardware Security Primitives](index.md) · [DAC 2024](../index.md)

**作者：** Changxu Liu, Hao Zhou, Lan Yang, Jiamin Xu, Patrick Dai, Fan Yang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a94；[DOI](https://doi.org/10.1145/3649329.3658259)

## 英文摘要

Multi-Scalar Multiplication (MSM) is a fundamental cryptographic primitive, which plays a crucial role in Zero-knowledge proof systems. In this paper, we optimize the single MSM Process Element (PE) utilizing buckets with fewer conflicts, enhanced by Greedybased scheduling, to achieve higher efficiency. The evaluation results show our optimized single MSM PE achieving a speedup of over two times on average, peaking at 3.63 times compared to previous works. Furthermore, we introduce Gypsophila, a scalable and bandwidth-optimized architecture for implementing multiple MSM PEs. Leveraging the characteristics of the bucket method, we optimize the data flow by balancing the throughput of bucket classification, bucket aggregation, and result aggregation in MSM. Simultaneously, multiple PEs with different data access patterns share a universal point input channel and post-processing unit, which improves the module utilization and mitigates the bandwidth pressure. Gypsophila with 16 PEs, accomplishes 16 MSM tasks in a mere 1.01% additional time, showcasing an approximate 7.8% reduction in area, with only about 1 16 of the bandwidth requirement, compared with 16 PEs without input channel and post-process unit sharing.

## 中文摘要

多标量乘法（MSM）是一种基础密码学原语，在零知识证明系统中起着关键作用。本文利用冲突更少的桶（bucket）并辅以基于贪心的调度，对单个 MSM 处理单元（PE）进行优化，从而实现更高的效率。评估结果表明，我们优化后的单个 MSM PE 平均取得超过两倍的加速，相较以往工作峰值可达 3.63 倍。此外，我们介绍 Gypsophila，一种用于实现多个 MSM PE 的可扩展且带宽优化的架构。借助桶方法的特点，我们通过平衡 MSM 中桶分类、桶聚合与结果聚合的吞吐来优化数据流。同时，具有不同数据访问模式的多个 PE 共享一个通用的点输入通道与后处理单元，从而提升了模块利用率并缓解了带宽压力。与不共享输入通道和后处理单元的 16 个 PE 相比，包含 16 个 PE 的 Gypsophila 仅以 1.01% 的额外时间完成 16 个 MSM 任务，面积减少约 7.8%，而带宽需求仅约为其 1/16。

## 英文关键词

Multi-Scalar Multiplication ; Zero-knowledge proofs ; Hardware Acceleration ; Parallel Computing ; Bandwidth Optimization

## 中文关键词

多标量乘法（MSM）；零知识证明；硬件加速；并行计算；带宽优化

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
