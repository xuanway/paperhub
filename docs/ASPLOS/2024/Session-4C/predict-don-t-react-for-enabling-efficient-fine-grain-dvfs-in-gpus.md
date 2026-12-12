---
title: "Predict; Don’t React for Enabling Efficient Fine-Grain DVFS in GPUs"
description: "ASPLOS 2024 · Session 4C · 预测而非反应：在 GPU 中实现高效细粒度 DVFS"
tags:
  - "ASPLOS2024"
  - "DVFS"
  - "GPUs"
  - "voltage-frequency scaling"
---

# Predict; Don’t React for Enabling Efficient Fine-Grain DVFS in GPUs

**中文标题：** 预测而非反应：在 GPU 中实现高效细粒度 DVFS

**所属 Session：** [Session 4C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Srikant Bharadwaj, Shomit Das, Kaushik Mazumdar, Bradford M. Beckmann, Stephen Kosonocky

**来源：** ASPLOS 2024 第 4 卷，pp. 253–267；[DOI](https://doi.org/10.1145/3623278.3624756)

## 英文摘要

With the continuous improvement of on-chip integrated voltage regulators (IVRs) and fast, adaptive frequency control, dynamic voltage-frequency scaling (DVFS) transition times have shrunk from the microsecond to the nanosecond regime, providing immense opportunity to improve energy efficiency. The key to unlocking the continued improvement in V/f circuit technology is the creation of new, smarter DVFS mechanisms that better adapt to rapid fluctuations in workload demand. It is particularly important to optimize fine-grain DVFS mechanisms for graphics processing units (GPUs) as the chips become ever more important workhorses in the datacenter. However, GPU’s massive amount of thread-level parallelism makes it uniquely difficult to determine the optimal V/f state at run-time. Existing solutions—mostly designed for single-threaded CPUs and longer time scales—fail to consider the seemingly chaotic, highly varying nature of GPU workloads at short time scales. This paper proposes a novel prediction mechanism, PCSTALL, that is tailored for emerging DVFS capabilities in GPUs and achieves near-optimal energy efficiency. Using the insights from our fine-grained workload analysis, we propose a wavefront-level program counter (PC) based DVFS mechanism that improves program behavior prediction accuracy by 32% on average as compared to the best performing prior predictor for a wide set of GPU applications at 1µs DVFS time epochs. Compared to the current state-of-art, our PC-based technique achieves 19% average improvement when optimized for Energy-Delay2 Product (ED2 P) at 50µs time epochs, reaching 32% when operated with 1µs DVFS technologies.

## 中文摘要

随着片上集成电压调节器（IVR）以及快速自适应频率控制的持续改进，动态电压频率调节（DVFS）的转换时间已从微秒级缩短到纳秒级，为提升能效带来了巨大机会。要持续释放 V/f 电路技术的改进潜力，关键在于创造更智能的新 DVFS 机制，以更好地适应工作负载需求的快速波动。随着 GPU 在数据中心中成为愈发重要的工作主力，针对 GPU 优化细粒度 DVFS 机制尤为重要。然而，GPU 海量的线程级并行使得在运行时确定最优 V/f 状态格外困难。现有方案大多面向单线程 CPU 和更长的时间尺度，未能考虑 GPU 工作负载在短时间尺度上看似混乱且高度变化的特性。本文提出一种为 GPU 新兴 DVFS 能力量身定制、可达到接近最优能效的新型预测机制 PCSTALL。基于我们对细粒度工作负载分析的洞见，我们提出一种波前级（wavefront-level）程序计数器（PC）驱动的 DVFS 机制；在 1 µs 的 DVFS 时间片上，对于大量 GPU 应用，相比此前表现最好的预测器，该机制将程序行为预测准确率平均提升 32%。与当前最先进技术相比，在以能量延迟平方积（ED2P）为优化目标、50 µs 时间片时，我们基于 PC 的技术平均提升 19%，而在采用 1 µs DVFS 技术运行时可达 32%。

## 英文关键词

DVFS ; GPUs ; voltage-frequency scaling ; program counter based prediction ; energy efficiency

## 中文关键词

动态电压频率调节；GPU；电压频率缩放；基于程序计数器的预测；能效

[返回 Session 4C](index.md) · [ASPLOS 2024 主页](../index.md)