---
title: "DRCTL: A Disorder-Resistant Computation Translation Layer Enhancing the Lifetime and Performance of Memristive CIM Architecture"
description: "MICRO 2024 · Session 2C · DRCTL：兼顾寿命与性能的忆阻存内计算抗无序翻译层"
tags:
  - "MICRO2024"
  - "Computing-in-Memory"
  - "Wear-Leveling"
  - "Dynamic Scheduling"
---

# DRCTL: A Disorder-Resistant Computation Translation Layer Enhancing the Lifetime and Performance of Memristive CIM Architecture

**中文标题：** DRCTL：兼顾寿命与性能的忆阻存内计算抗无序翻译层

**所属 Session：** [Session 2C](index.md) · [MICRO 2024](../index.md)

**作者：** Heng Zhou, Bing Wu, Huan Cheng, Jinpeng Liu, Taoming Lei, Dan Feng, Wei Tong

**来源：** MICRO 2024，pp. 263–277；[DOI](https://doi.org/10.1109/MICRO61859.2024.00028)

## 英文摘要

The memristive Computing-in-Memory (CIM) system can efficiently accelerate matrix-vector multiplication (MVM) operations through in-situ computing. The data layout has a significant impact on the communication performance of CIM systems. Existing software-level communication optimizations aim to reduce communication distance by carefully designing static data layouts, while wear-leveling (WL) and error mitigation methods use dynamic scheduling to enhance system reliability, resulting in randomized data layouts and increased communication overhead. Besides, existing CIM compilers directly map data to physical crossbars and generate instructions, which causes inconvenience for dynamic scheduling. To address these challenges of balancing communication performance and reliability while coordinating existing CIM compilers and dynamic scheduling, we propose a disorder-resistant computation translation layer (DRCTL), which improves system lifetime and communication performance through co-optimization of data layout and dynamic scheduling. It consists of three parts: (1) We propose an address conversion method for dynamic scheduling, which updates the addresses in the instruction stream after dynamic scheduling, thereby avoiding recompilation. (2) Dynamic scheduling strategy for reliability improvement. We propose a hierarchical wear-leveling (HWL) strategy, which reduces communication by increasing scheduling granularity. (3) Communication optimization for dynamic scheduling. We propose data layout-aware selective remapping (LASR), which helps dynamic scheduling methods improve communication locality and reduce latency by exploiting data dependencies. The experiments demonstrate that HWL extends lifetime by 100.3-205.9x compared to not using WL. Even with a slight lifetime decrease compared to the state-of-the-art WL (TIWL), it still supports continuous neural network training for 7 years. After applying LASR to HWL, the number of execution cycles, energy consumption, on-chip and off-chip NoC accesses decrease by an average of 26.91%, 26.88%, 36.41%, and 80.62%, respectively.

## 中文摘要

忆阻存内计算（CIM）系统可通过原位计算高效加速矩阵—向量乘法（MVM）运算。数据布局对 CIM 系统的通信性能有显著影响。现有软件层面的通信优化通过精心设计静态数据布局来缩短通信距离，而磨损均衡（wear-leveling，WL）与错误缓解方法则采用动态调度以提升系统可靠性，二者导致数据布局被随机化、通信开销上升。此外，现有 CIM 编译器将数据直接映射到物理交叉阵列并生成指令，给动态调度带来不便。为在协调现有 CIM 编译器与动态调度的同时，兼顾通信性能与可靠性，本文提出抗无序计算翻译层 DRCTL，通过数据布局与动态调度的协同优化提升系统寿命与通信性能。DRCTL 包含三部分：（1）面向动态调度的地址转换方法——在动态调度后更新指令流中的地址，从而避免重新编译；（2）面向可靠性提升的动态调度策略——提出分层磨损均衡（hierarchical wear-leveling，HWL）策略，通过增大调度粒度来减少通信；（3）面向动态调度的通信优化——提出数据布局感知的选择性重映射（data layout-aware selective remapping，LASR），利用数据依赖关系帮助动态调度方法改善通信局部性并降低时延。实验表明，相比不使用磨损均衡，HWL 将寿命延长 100.3–205.9 倍；即便相比最先进的磨损均衡方案 TIWL 寿命略有下降，仍可支撑连续神经网络训练 7 年。在 HWL 之上应用 LASR 后，执行周期数、能耗、片上与片外 NoC 访问量平均分别下降 26.91%、26.88%、36.41% 与 80.62%。

## 英文关键词

computing-in-memory; wear-leveling; dynamic scheduling

## 中文关键词

存内计算；磨损均衡；动态调度

[返回 Session 2C](index.md) · [MICRO 2024 主页](../index.md)
