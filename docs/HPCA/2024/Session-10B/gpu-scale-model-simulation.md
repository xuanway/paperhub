---
title: "GPU Scale-Model Simulation"
description: "HPCA 2024 · GPU"
tags:
  - "HPCA2024"
  - "GPU"
---

# GPU Scale-Model Simulation

**作者：** Hossein SeyyedAghaei, Mahmood Naderan-Tahan, Lieven Eeckhout（Ghent University）

**会议：** HPCA 2024，pp. 1125–1140；[DOI](https://doi.org/10.1109/HPCA57654.2024.00088)

---

## 中文标题

GPU 比例模型仿真

## 英文摘要

The continuously increasing GPU system scale and compute capabilities, i.e., increasing number of streaming multiprocessors (SMs), caches, on-chip and off-chip memory bandwidth, pose a major challenge for performance evaluation methodologies. Architectural simulation is time-consuming and resource-intensive, and because of simulator and/or simulation host infrastructure limitations, it might not even be possible to simulate large-scale systems. Scale-model simulation is a recently proposed performance prediction methodology to predict large-scale system performance based on (much smaller) scale models. Prior work in scale-model simulation for general-purpose multi-core CPUs and specialized graph analytics accelerators, unfortunately, cannot be readily applied to GPUs because different GPU applications exhibit vastly different scaling behavior with system size, thereby breaking the one-size-fits-all regression model deployed in prior work.

This paper proposes a GPU scale-model simulation methodology that leverages performance measurements of two scale models alongside a miss rate curve to predict GPU target system performance. A key asset of GPU scale-model simulation is that it does not require access to a simulation model of the target system, unlike prior work in simulation acceleration. Our experimental evaluation demonstrates the accuracy of GPU scale-model simulation for both strong-scaling and weak-scaling workload scenarios. Under strong scaling, the performance of a 128-SM target system is predicted within 4% error on average, and at most 17%, using 8-SM and 16-SM scale models. Under weak scaling, the performance of a 128-SM target system is estimated with an average error of 1.7%, and at most 4.5%, while yielding a 9.3× simulation time speedup. We furthermore demonstrate how scale-model simulation predicts multi-chiplet GPU performance with an average error of 2.5% (and at most 4.3%). Alternate solutions are substantially less accurate.

## 中文摘要

GPU 系统规模与算力的持续增长，即流多处理器（SM）数量、缓存、片上与片外内存带宽的不断增加，给性能评测方法带来了重大挑战。体系结构仿真耗时且耗费资源，并且由于仿真器或仿真宿主基础设施的限制，甚至可能无法对大规模系统进行仿真。比例模型仿真是一种近期提出的性能预测方法，基于（远小得多的）比例模型来预测大规模系统的性能。遗憾的是，此前面向通用多核 CPU 与专用图分析加速器的比例模型仿真工作无法直接用于 GPU，因为不同 GPU 应用随系统规模呈现出迥异的伸缩行为，从而打破了此前工作中"一刀切"的回归模型。

本文提出一种 GPU 比例模型仿真方法，利用两个比例模型的性能测量结果配合一条缺失率曲线，来预测 GPU 目标系统的性能。GPU 比例模型仿真的一个关键优势在于：与以往的仿真加速工作不同，它不需要访问目标系统的仿真模型。我们的实验评估证明了该方法在强伸缩与弱伸缩两类工作负载场景下的准确性。强伸缩下，使用 8-SM 与 16-SM 比例模型对 128-SM 目标系统性能的预测平均误差在 4% 以内、最大 17%；弱伸缩下，对 128-SM 目标系统的性能估计平均误差为 1.7%、最大 4.5%，同时带来 9.3× 的仿真时间加速。我们进一步展示了比例模型仿真预测多芯粒 GPU 性能的表现，平均误差 2.5%（最大 4.3%）。其他替代方案的准确度则明显更低。

## 英文关键词

GPU; scale-model simulation; performance prediction; strong scaling; weak scaling

## 中文关键词

GPU；比例模型仿真；性能预测；强伸缩；弱伸缩

[返回 Session 10B](index.md) · [HPCA 2024 主页](../index.md)
