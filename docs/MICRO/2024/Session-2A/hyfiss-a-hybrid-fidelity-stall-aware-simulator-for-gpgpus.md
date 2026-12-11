---
title: "HyFiSS: A Hybrid Fidelity Stall-Aware Simulator for GPGPUs"
description: "MICRO 2024 · Session 2A · HyFiSS：面向 GPGPU 的混合保真度停顿感知模拟器"
tags:
  - "MICRO2024"
  - "GPGPU Simulation"
  - "Workload Characterization"
---

# HyFiSS: A Hybrid Fidelity Stall-Aware Simulator for GPGPUs

**中文标题：** HyFiSS：面向 GPGPU 的混合保真度停顿感知模拟器

**所属 Session：** [Session 2A](index.md) · [MICRO 2024](../index.md)

**作者：** Jianchao Yang, Mei Wen, Dong Chen, Zhaoyun Chen, Zeyu Xue, Yuhang Li, Junzhong Shen, Yang Shi

**来源：** MICRO 2024，pp. 168–185；[DOI](https://doi.org/10.1109/MICRO61859.2024.00022)

## 英文摘要

The widespread adoption of GPUs has driven the development of GPU simulators, which, in turn, lead advancements in both GPU architectures and software optimization. Trace-driven cycle-accurate simulators, which provide detailed microarchitectural models and clock-level precision, come at the cost of extended simulation times and require high computational resources. Their scalability has become a bottleneck. A growing trend is the adoption of cycle-approximate simulators, which introduce mathematical modeling of partial hardware units and utilize sampling to accelerate simulation. However, this approach faces challenges regarding the accuracy of performance predictions. To address these limitations, we introduce HyFiSS, a hybrid fidelity stall-aware GPU simulator. HyFiSS features fine-grained stall events tracking and attribution by constructing a detailed execution pipeline model for various stall events on Streaming Multiprocessors (SMs). It accurately emulates the thread block scheduler behavior using real-time scheduling logs and utilizes sampling based on thread block sets to minimize the precision loss due to fine-grained sampling points on the microarchitectural state. We achieve a balance between reliability, speed, and the level of simulation detail, especially regarding bottlenecks. By evaluating a diverse set of benchmarks, HyFiSS achieves a mean absolute percentage error in predicting active cycles that is comparable to the state-of-the-art cycle-accurate simulator Accel-Sim. Moreover, HyFiSS achieves a substantial 12.8× speedup in the simulation efficiency compared to Accel-Sim. HyFiSS also requires at least 3.2× less disk storage than both Accel-Sim and another state-of-the-art cycle-approximate simulator PPT-GPU due to its efficient SASS (Streaming Assembler) traces compression. With precise, per-cycle stall events statistics, HyFiSS can provide accurate GPU performance metrics and stall cause reporting. This significantly simplifies performance analysis, bottleneck identification, and performance optimization tasks for researchers, making it easier to enhance GPU performance effectively.

## 中文摘要

GPU 的广泛采用推动了 GPU 模拟器的发展，而模拟器又反过来推动了 GPU 架构与软件优化的进步。基于迹驱动、周期精确的模拟器能够提供细致的微架构模型与时钟级精度，但代价是仿真时间大幅延长且需要大量计算资源，其可扩展性已成为瓶颈。当前的一个趋势是采用周期近似（cycle-approximate）模拟器，即对部分硬件单元引入数学建模并利用采样加速仿真；然而，该方法在性能预测精度方面面临挑战。为解决这些局限，本文提出 HyFiSS，一种混合保真度、停顿感知的 GPU 模拟器。HyFiSS 通过为流多处理器（SM）上的各类停顿事件构建细致的执行流水线模型，实现细粒度的停顿事件跟踪与归因；它利用实时调度日志准确模拟线程块调度器行为，并采用基于线程块集合的采样，以尽量减少因微架构状态上的细粒度采样点而带来的精度损失。我们在可靠性、速度与仿真细节水平（尤其是瓶颈方面）之间取得了平衡。通过在多种基准测试上的评估，HyFiSS 在预测活跃周期上的平均绝对百分比误差与当前最先进的周期精确模拟器 Accel-Sim 相当。此外，HyFiSS 相比 Accel-Sim 在仿真效率上取得 12.8× 的大幅加速；得益于高效的 SASS（Streaming Assembler）迹压缩，HyFiSS 所需磁盘存储比 Accel-Sim 与另一款最先进的周期近似模拟器 PPT-GPU 都至少少 3.2×。借助精确的每周期停顿事件统计，HyFiSS 能够提供准确的 GPU 性能指标与停顿原因报告，显著简化研究人员的性能分析、瓶颈定位与性能优化工作，从而更有效地提升 GPU 性能。

## 英文关键词

GPGPU Simulation; Workload Characterization

## 中文关键词

GPGPU 仿真；工作负载特征刻画

## 代码与研究制品

- 代码仓库：[https://github.com/ConvolutedDog/HyFiSS](https://github.com/ConvolutedDog/HyFiSS)
- 论文图表复现脚本：[https://github.com/ConvolutedDog/Paper-Figures](https://github.com/ConvolutedDog/Paper-Figures)
- 结果处理脚本：[https://github.com/ConvolutedDog/Results-Process-Scripts](https://github.com/ConvolutedDog/Results-Process-Scripts)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13150677](https://doi.org/10.5281/zenodo.13150677)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 2A](index.md) · [MICRO 2024 主页](../index.md)
